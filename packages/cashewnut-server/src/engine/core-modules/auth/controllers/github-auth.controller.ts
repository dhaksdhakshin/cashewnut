import {
  Controller,
  Get,
  Req,
  Res,
  UseFilters,
  UseGuards,
} from '@nestjs/common';

import { Response } from 'express';

import { AuthOAuthExceptionFilter } from 'src/engine/core-modules/auth/filters/auth-oauth-exception.filter';
import { AuthRestApiExceptionFilter } from 'src/engine/core-modules/auth/filters/auth-rest-api-exception.filter';
import { GithubOauthGuard } from 'src/engine/core-modules/auth/guards/github-oauth.guard';
import { GithubProviderEnabledGuard } from 'src/engine/core-modules/auth/guards/github-provider-enabled.guard';
import { AuthService } from 'src/engine/core-modules/auth/services/auth.service';
import { GithubRequest } from 'src/engine/core-modules/auth/strategies/github.auth.strategy';
import { AuthProviderEnum } from 'src/engine/core-modules/workspace/types/workspace.type';
import { NoPermissionGuard } from 'src/engine/guards/no-permission.guard';
import { PublicEndpointGuard } from 'src/engine/guards/public-endpoint.guard';

@Controller('auth/github')
@UseFilters(AuthRestApiExceptionFilter)
export class GithubAuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  @UseGuards(
    GithubProviderEnabledGuard,
    GithubOauthGuard,
    PublicEndpointGuard,
    NoPermissionGuard,
  )
  async githubAuth() {
    // As this method is protected by GitHub Auth guard, it will trigger GitHub SSO flow
    return;
  }

  @Get('redirect')
  @UseGuards(
    GithubProviderEnabledGuard,
    GithubOauthGuard,
    PublicEndpointGuard,
    NoPermissionGuard,
  )
  @UseFilters(AuthOAuthExceptionFilter)
  async githubAuthRedirect(@Req() req: GithubRequest, @Res() res: Response) {
    return res.redirect(
      await this.authService.signInUpWithSocialSSO(
        req.user,
        AuthProviderEnum.Github,
      ),
    );
  }
}
