const {
    test,
    expect
} = require('../fixtures/baseTest');

test(
    'Verify User Is Logged In',
    async ({ loggedInPage }) => {

        await expect(
            loggedInPage
        ).toHaveURL(
            /Index/
        );
    }
);