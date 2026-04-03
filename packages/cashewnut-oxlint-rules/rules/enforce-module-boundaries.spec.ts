import { RuleTester } from 'oxlint/plugins-dev';

import { rule, RULE_NAME } from './enforce-module-boundaries';

const depConstraints = [
  {
    sourceTag: 'scope:frontend',
    onlyDependOnLibsWithTags: ['scope:shared', 'scope:frontend'],
  },
  {
    sourceTag: 'scope:backend',
    onlyDependOnLibsWithTags: ['scope:shared', 'scope:backend'],
  },
  {
    sourceTag: 'scope:shared',
    onlyDependOnLibsWithTags: ['scope:shared'],
  },
];

const ruleTester = new RuleTester();

ruleTester.run(RULE_NAME, rule, {
  valid: [
    {
      code: "import { isDefined } from 'cashewnut-shared';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-front/src/utils.ts',
    },
    {
      code: "import { Button } from 'cashewnut-ui';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-front/src/components.tsx',
    },
    {
      code: "import { isDefined } from 'cashewnut-shared';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-server/src/utils.ts',
    },
    {
      code: "import { helper } from './local';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-front/src/utils.ts',
    },
    {
      code: "import lodash from 'lodash';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-front/src/utils.ts',
    },
    {
      code: "import { isDefined } from 'cashewnut-shared';",
      options: [{ depConstraints: [] }],
      filename: '/project/packages/cashewnut-front/src/utils.ts',
    },
  ],
  invalid: [
    {
      code: "import { ServerService } from 'cashewnut-server';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-front/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { Component } from 'cashewnut-front';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-server/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { Component } from 'cashewnut-front';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-shared/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { ServerThing } from 'cashewnut-server';",
      options: [{ depConstraints }],
      filename: '/project/packages/cashewnut-shared/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
  ],
});
