/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  overrides: [
    {
      files: ['*.scss', '**/*.scss'],
      extends: ['stylelint-config-standard-scss'],
    },
  ],
  rules: {
    'block-no-empty': true,
    'comment-empty-line-before': null,
    'selector-not-notation': null,
  },
};
