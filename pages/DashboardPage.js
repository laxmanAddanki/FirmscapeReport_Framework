const WaitUtils =
    require('../utils/WaitUtils');

class DashboardPage {

    constructor(page) {

        this.page = page;

        this.waitUtils =
            new WaitUtils(page);

        this.firmscapeMenu =
            page.locator(
                "//a//div[contains(text(),'Firmscape')]"
            );
        this.firmscapeMenuvisibility = page.locator("");

        this.firmscapeReport =
            page.locator(
                "//span[@data-report-name='FirmscapeReport']/parent::div"
            );
    }

    async clickFirmscapeMenu() {

         await this.waitUtils
            .waitForPageReady();

        await this.firmscapeMenu.waitFor({ state: 'visible', timeout: 15000 });
        await this.firmscapeMenu.click({ timeout: 15000 });
    }

    async openFirmscapeReport() {

        await this.waitUtils
            .waitForPageReady();

        await this.firmscapeReport.waitFor({ state: 'visible', timeout: 30000 });
        await this.firmscapeReport.click({ timeout: 15000 });
    }

    async waitForDashboard() {

        await this.waitUtils
            .waitForPageReady();
    }
}

module.exports = DashboardPage;