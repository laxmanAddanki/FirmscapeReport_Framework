const base = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const FirmscapeReportPage = require('../pages/FirmscapeReportPage');
const WaitUtils = require('../utils/WaitUtils');
const env = require('../config/env');

exports.test = base.test.extend({

    loggedInPage: async ({ page }, use) => {

        page.setDefaultTimeout(30000);
        page.setDefaultNavigationTimeout(60000);

        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        const firmscapeReportPage = new FirmscapeReportPage(page);
        const waitUtils = new WaitUtils(page);

        // Navigate to application
        await page.goto(
            env.baseURL,
            { waitUntil: 'networkidle' }
        );

        // Login
        await loginPage.login(
            env.username,
            env.password
        );

        // Wait for dashboard
        await waitUtils.waitForPageReady();

        await dashboardPage.waitForDashboard();

        // Open Firmscape menu
        await dashboardPage.clickFirmscapeMenu();

        // Open Firmscape report
        await dashboardPage.openFirmscapeReport();

        // Wait for report page
        await firmscapeReportPage.waitForReportToLoad();

        await use(page);
    }

});

exports.expect = base.expect;