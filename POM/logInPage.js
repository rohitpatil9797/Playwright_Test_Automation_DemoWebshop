const { expect } = require('@playwright/test');

 
 class LoginPage {
 
    /**
     * @param {Page} page
     */
    //Constructor called to memory creation for the objects
    constructor(page) {
        this.page = page;
        this.login_btn = page.locator("//a[@class='ico-login']").describe("Login Button");
        this.username = page.locator("//input[@id='Email']").describe('Email');
        this.password = page.locator("//input[@id='Password']").describe('Password');
        this.remember_btn = page.locator("//input[@id='RememberMe']").describe("Remember Me Button");
        this.btn_login = page.locator("//input[@class='button-1 login-button']").describe('Login');
        this.logout_btn = page.locator("//a[@class='ico-logout']").describe("Log out Button");

        this.login_error = page.locator("//div[@class='validation-summary-errors']").describe("Login Error Message");
    }
 
        //Methods created
    async goto() {      //browser open and redirect to this page
        await this.page.goto('https://demowebshop.tricentis.com/login');
        await this.login_btn.click();
    }
 
    async user_enters_username(email) {          //Passing username as parameter (parameterized)
        await this.username.fill(email);
    }
 
    async user_enters_password(password) {      //passing password as parameter (parameterized)
        await this.password.fill(password);
    }
 
    async user_clicks_login(email) { 
        await this.remember_btn.click(); 
        await this.btn_login.click();
        console.log("Logged in Successylly with "+email);

    // await expect(this.page.locator('//div[@class="header-links-wrapper"]//a[@class="ico-logout"]')).toBeVisible();
    }

    async logout(){
        await this.logout_btn.click();
        await expect(this.login_btn).toBeVisible();
        console.log("\n Logged out successfully.") ; 
    }

    async Login_negative_scenario(email, password){
        await this.page.goto('https://demowebshop.tricentis.com/login');
        await this.login_btn.click();
        await this.username.fill(email);
        await this.password.fill(password);
        await this.btn_login.click();
        await expect(this.login_error).toBeVisible();
        console.log(await this.login_error.textContent());

    }
}
 
module.exports = { LoginPage };
 