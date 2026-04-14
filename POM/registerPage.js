const { expect } = require('@playwright/test');
 
 class RegisterPage {
 
    /**
     * @param {Page} page
     */
    //Constructor called to memory creation for the objects
    constructor(page) {
        this.page = page;
        this.register = page.locator("//a[@class='ico-register']").describe("Register button");
        this.gender = page.locator("//div[@class='gender']").describe("Gender");
        this.firstName = page.locator("//input[@id='FirstName']").describe('First Name');
        this.lastName = page.locator("//input[@id='LastName']").describe('Last Name');
        this.email = page.locator("//input[@id='Email']").describe('Email');
        this.password = page.locator("//input[@id='Password']").describe('Password');
        this.retype_password = page.locator("//input[@id='ConfirmPassword']").describe('Confirm Password');
        this.registered  = page.locator("//input[@id='register-button']").describe('Login');
        this.RegisterHeader = page.locator("//div[@class='header-links-wrapper']//a[@class='account'][1]").describe("Login ID");
    }
 
        //Methods created
    async goto_register() {      //browser open and redirect to this page    
        await this.register.click();
    }
 
    async select_gender(gender){
        if(gender == 'Male'){
            await this.page.locator('#gender-male').check();
        } else{
            await this.page.locator('#gender-female').check();
        }
        //await this.page.getByRole('radio',{name: gender}).check();
    }

    async user_enters_Firstname(firstName) {          //Passing firstname as parameter (parameterized)
        await this.firstName.fill(firstName);
    }
    
    async user_enters_lastName(lastName) {          //Passing lastname as parameter (parameterized)
        await this.lastName.fill(lastName);
    }

    async user_enters_email(email) {          //Passing email as parameter (parameterized)
        await this.email.fill(email);
    }

    async user_enters_password(password) {      //passing password as parameter (parameterized)
        await this.password.fill(password);
        await this.retype_password.fill(password);

    }
 
    async clicks_register(email) {  
        await this.registered.click();
        console.log("Registration Successfully.");

        console.log("Registerd with "+email);
        await expect (this.RegisterHeader).toHaveText(email);
    }
}
 
module.exports = { RegisterPage };
 