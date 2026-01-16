
// support/cucumber.mjs
export default {
  default: {
    require: [
      'features/**/*.js',
    ],
    paths: ['features/**/*.feature'],
    publishQuiet: true,
    format: [
      'progress',
      ['html:reports/cucumber-report.html', { embeddedAssets: true }]
    ]
  }
};
``
