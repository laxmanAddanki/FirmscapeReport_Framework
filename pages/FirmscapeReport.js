const WaitUtils =
    require('../utils/WaitUtils');

class FirmscapeReportPage {

    constructor(page) {

        this.page = page;

        this.waitUtils =
            new WaitUtils(page);

        this.reportHeader =
            page.locator("//h2[contains(text(),'Firmscape Report')]");
    }

    async waitForReportToLoad() {

        try {
            await this.page.waitForLoadState('networkidle', { timeout: 45000 });
        } catch (error) {
            console.warn('Network idle timeout during report load, continuing:', error.message);
        }

        await this.reportHeader.waitFor({
            state: 'visible',
            timeout: 45000
        });
    }
}

module.exports = FirmscapeReportPage;