const { test, expect } = require('../fixtures/baseTest');

const DashboardPage = require('../pages/DashboardPage');
const FirmscapeReportPage = require('../pages/FirmscapeReport');

test(
    'Open Firmscape Report',
    async ({ loggedInPage }) => {

        const dashboardPage =
            new DashboardPage(loggedInPage);

        const firmscapeReportPage =
            new FirmscapeReportPage(loggedInPage);

        await dashboardPage.waitForDashboard();

        await dashboardPage.clickFirmscapeMenu();

        await dashboardPage.openFirmscapeReport();

        await firmscapeReportPage.waitForReportToLoad();

        await expect(
            firmscapeReportPage.reportHeader
        ).toBeVisible();
    }
);