class WaitUtils {

    constructor(page) {

        this.page = page;

        this.loader =
            page.locator('#loader');
    }

    async waitForPageReady() {

        try {
            await this.loader.waitFor({
                state: 'hidden',
                timeout: 450000
            });
        } catch (error) {
            console.warn('Loader element not found or timeout, continuing anyway:', error.message);
        }

        try {
            await this.page.waitForLoadState(
                'networkidle',
                { timeout: 45000 }
            );
        } catch (error) {
            console.warn('Network idle timeout, continuing anyway:', error.message);
        }
    }

    async waitForElement(locator, options = {}) {

        const defaultOptions = {
            state: 'visible',
            timeout: 30000,
            ...options
        };

        await locator.waitFor(defaultOptions);
    }
}

module.exports = WaitUtils;