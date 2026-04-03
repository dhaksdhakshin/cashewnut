import { Injectable } from '@nestjs/common';

import { isNonEmptyString } from '@sniptt/guards';

import { NodeEnvironment } from 'src/engine/core-modules/cashewnut-config/interfaces/node-environment.interface';
import { SupportDriver } from 'src/engine/core-modules/cashewnut-config/interfaces/support.interface';

import {
  type ClientAIModelConfig,
  type ClientConfig,
} from 'src/engine/core-modules/client-config/client-config.entity';
import { DomainServerConfigService } from 'src/engine/core-modules/domain/domain-server-config/services/domain-server-config.service';
import { PUBLIC_FEATURE_FLAGS } from 'src/engine/core-modules/feature-flag/constants/public-feature-flag.const';
import { CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';
import { convertDollarsToBillingCredits } from 'src/engine/metadata-modules/ai/ai-billing/utils/convert-dollars-to-billing-credits.util';
import {
  AI_MODELS,
  DEFAULT_FAST_MODEL,
  DEFAULT_SMART_MODEL,
  InferenceProvider,
} from 'src/engine/metadata-modules/ai/ai-models/constants/ai-models.const';
import { AiModelRegistryService } from 'src/engine/metadata-modules/ai/ai-models/services/ai-model-registry.service';

@Injectable()
export class ClientConfigService {
  constructor(
    private cashewnutConfigService: CashewnutConfigService,
    private domainServerConfigService: DomainServerConfigService,
    private aiModelRegistryService: AiModelRegistryService,
  ) {}

  private isCloudflareIntegrationEnabled(): boolean {
    return (
      !!this.cashewnutConfigService.get('CLOUDFLARE_API_KEY') &&
      !!this.cashewnutConfigService.get('CLOUDFLARE_ZONE_ID')
    );
  }

  async getClientConfig(): Promise<ClientConfig> {
    const captchaProvider = this.cashewnutConfigService.get('CAPTCHA_DRIVER');
    const supportDriver = this.cashewnutConfigService.get('SUPPORT_DRIVER');
    const calendarBookingPageId = this.cashewnutConfigService.get(
      'CALENDAR_BOOKING_PAGE_ID',
    );

    const availableModels =
      this.aiModelRegistryService.getAdminFilteredModels();

    const aiModels: ClientAIModelConfig[] = availableModels.map(
      (registeredModel) => {
        const builtInModel = AI_MODELS.find(
          (m) => m.modelId === registeredModel.modelId,
        );

        return {
          modelId: registeredModel.modelId,
          label: builtInModel?.label || registeredModel.modelId,
          modelFamily: builtInModel?.modelFamily,
          inferenceProvider: registeredModel.inferenceProvider,
          nativeCapabilities: builtInModel?.nativeCapabilities,
          inputCostPerMillionTokensInCredits: builtInModel
            ? convertDollarsToBillingCredits(
                builtInModel.inputCostPerMillionTokens,
              )
            : 0,
          outputCostPerMillionTokensInCredits: builtInModel
            ? convertDollarsToBillingCredits(
                builtInModel.outputCostPerMillionTokens,
              )
            : 0,
          deprecated: builtInModel?.deprecated,
          isRecommended: builtInModel?.isRecommended,
        };
      },
    );

    if (aiModels.length > 0) {
      const defaultSpeedModel =
        this.aiModelRegistryService.getDefaultSpeedModel();
      const defaultSpeedModelConfig = AI_MODELS.find(
        (m) => m.modelId === defaultSpeedModel?.modelId,
      );
      const defaultSpeedModelLabel =
        defaultSpeedModelConfig?.label ||
        defaultSpeedModel?.modelId ||
        'Default';

      const defaultPerformanceModel =
        this.aiModelRegistryService.getDefaultPerformanceModel();
      const defaultPerformanceModelConfig = AI_MODELS.find(
        (m) => m.modelId === defaultPerformanceModel?.modelId,
      );
      const defaultPerformanceModelLabel =
        defaultPerformanceModelConfig?.label ||
        defaultPerformanceModel?.modelId ||
        'Default';

      aiModels.unshift(
        {
          modelId: DEFAULT_SMART_MODEL,
          label: `Best (${defaultPerformanceModelLabel})`,
          inferenceProvider: InferenceProvider.NONE,
          inputCostPerMillionTokensInCredits: 0,
          outputCostPerMillionTokensInCredits: 0,
        },
        {
          modelId: DEFAULT_FAST_MODEL,
          label: `Best (${defaultSpeedModelLabel})`,
          inferenceProvider: InferenceProvider.NONE,
          inputCostPerMillionTokensInCredits: 0,
          outputCostPerMillionTokensInCredits: 0,
        },
      );
    }

    const clientConfig: ClientConfig = {
      appVersion: this.cashewnutConfigService.get('APP_VERSION'),
      billing: {
        isBillingEnabled: this.cashewnutConfigService.get('IS_BILLING_ENABLED'),
        billingUrl: this.cashewnutConfigService.get('BILLING_PLAN_REQUIRED_LINK'),
        trialPeriods: [
          {
            duration: this.cashewnutConfigService.get(
              'BILLING_FREE_TRIAL_WITH_CREDIT_CARD_DURATION_IN_DAYS',
            ),
            isCreditCardRequired: true,
          },
          {
            duration: this.cashewnutConfigService.get(
              'BILLING_FREE_TRIAL_WITHOUT_CREDIT_CARD_DURATION_IN_DAYS',
            ),
            isCreditCardRequired: false,
          },
        ],
      },
      aiModels,
      authProviders: {
        google: this.cashewnutConfigService.get('AUTH_GOOGLE_ENABLED'),
        github: this.cashewnutConfigService.get('AUTH_GITHUB_ENABLED'),
        magicLink: false,
        password: this.cashewnutConfigService.get('AUTH_PASSWORD_ENABLED'),
        microsoft: this.cashewnutConfigService.get('AUTH_MICROSOFT_ENABLED'),
        sso: [],
      },
      signInPrefilled: this.cashewnutConfigService.get('SIGN_IN_PREFILLED'),
      isMultiWorkspaceEnabled: this.cashewnutConfigService.get(
        'IS_MULTIWORKSPACE_ENABLED',
      ),
      isEmailVerificationRequired: this.cashewnutConfigService.get(
        'IS_EMAIL_VERIFICATION_REQUIRED',
      ),
      defaultSubdomain: this.cashewnutConfigService.get('DEFAULT_SUBDOMAIN'),
      frontDomain: this.domainServerConfigService.getFrontUrl().hostname,
      support: {
        supportDriver: supportDriver ? supportDriver : SupportDriver.NONE,
        supportFrontChatId: this.cashewnutConfigService.get(
          'SUPPORT_FRONT_CHAT_ID',
        ),
      },
      sentry: {
        environment: this.cashewnutConfigService.get('SENTRY_ENVIRONMENT'),
        release: this.cashewnutConfigService.get('APP_VERSION'),
        dsn: this.cashewnutConfigService.get('SENTRY_FRONT_DSN'),
      },
      captcha: {
        provider: captchaProvider ? captchaProvider : undefined,
        siteKey: this.cashewnutConfigService.get('CAPTCHA_SITE_KEY'),
      },
      chromeExtensionId: this.cashewnutConfigService.get('CHROME_EXTENSION_ID'),
      api: {
        mutationMaximumAffectedRecords: this.cashewnutConfigService.get(
          'MUTATION_MAXIMUM_AFFECTED_RECORDS',
        ),
      },
      isAttachmentPreviewEnabled: this.cashewnutConfigService.get(
        'IS_ATTACHMENT_PREVIEW_ENABLED',
      ),
      analyticsEnabled: this.cashewnutConfigService.get('ANALYTICS_ENABLED'),
      canManageFeatureFlags:
        this.cashewnutConfigService.get('NODE_ENV') ===
          NodeEnvironment.DEVELOPMENT ||
        this.cashewnutConfigService.get('IS_BILLING_ENABLED'),
      publicFeatureFlags: PUBLIC_FEATURE_FLAGS,
      isMicrosoftMessagingEnabled: this.cashewnutConfigService.get(
        'MESSAGING_PROVIDER_MICROSOFT_ENABLED',
      ),
      isMicrosoftCalendarEnabled: this.cashewnutConfigService.get(
        'CALENDAR_PROVIDER_MICROSOFT_ENABLED',
      ),
      isGoogleMessagingEnabled: this.cashewnutConfigService.get(
        'MESSAGING_PROVIDER_GMAIL_ENABLED',
      ),
      isGoogleCalendarEnabled: this.cashewnutConfigService.get(
        'CALENDAR_PROVIDER_GOOGLE_ENABLED',
      ),
      isConfigVariablesInDbEnabled: this.cashewnutConfigService.get(
        'IS_CONFIG_VARIABLES_IN_DB_ENABLED',
      ),
      isImapSmtpCaldavEnabled: this.cashewnutConfigService.get(
        'IS_IMAP_SMTP_CALDAV_ENABLED',
      ),
      allowRequestsToCashewnutIcons: this.cashewnutConfigService.get(
        'ALLOW_REQUESTS_TO_CASHEWNUT_ICONS',
      ),
      calendarBookingPageId: isNonEmptyString(calendarBookingPageId)
        ? calendarBookingPageId
        : undefined,
      isCloudflareIntegrationEnabled: this.isCloudflareIntegrationEnabled(),
      isClickHouseConfigured: !!this.cashewnutConfigService.get('CLICKHOUSE_URL'),
    };

    return clientConfig;
  }
}
