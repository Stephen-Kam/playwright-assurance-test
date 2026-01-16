
// support/cucumber.mjs
export default {
  default: {
    require: [
      'features/step-definitions/**/*.js',
      'support/hooks.js',
      'features/step-definitions/world.js',
    ],
    paths: ['features/**/*.feature'],
    publishQuiet: true,
    format: [
      'progress',
      ['html:reports/cucumber-report.html', { embeddedAssets: true }]
    ],
    parallel: 2,
    tags: 'not @ignore',
    worldParameters: {}
  }
};
``
