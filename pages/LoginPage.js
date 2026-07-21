class LoginPage {

    constructor(page) {

        this.page = page;

        // Locators

        this.usernameTextBox =
            page.locator('#userName');

        this.passwordTextBox =
            page.locator('#Password');

        this.loginButton =
            page.locator('#loginButton');
    }

    async enterUsername(username) {

        await this.usernameTextBox.waitFor({ timeout: 15000 });
        await this.usernameTextBox.fill(
            username
        );
    }

    async enterPassword(password) {

        await this.passwordTextBox.waitFor({ timeout: 15000 });
        await this.passwordTextBox.fill(
            password
        );
    }

    async clickLoginButton() {

        await this.loginButton.waitFor({ state: 'visible', timeout: 15000 });
        await this.loginButton.click({ timeout: 15000 });
    }

    async login(username, password) {

        await this.enterUsername(
            username
        );

        await this.enterPassword(
            password
        );

        await this.clickLoginButton();
    }
}

module.exports = LoginPage;