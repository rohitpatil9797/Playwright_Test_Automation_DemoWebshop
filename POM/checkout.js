const { expect } = require('@playwright/test');
const { describe } = require('node:test');

import { faker } from '@faker-js/faker';

 class checkoutPage {
 
    /**
     * @param {Page} page
     */
    //Constructor called to memory creation for the objects
    constructor(page) {
        this.page = page;
        this.homeurl = 'https://demowebshop.tricentis.com/cart';

        this.selectCountry = page.locator("//select[@class='country-input']").describe("Select Country");
        this.zip = page.locator("//input[@class='zip-input']").describe("Zip Code");
        this.estimate_shipping = page.locator("//input[@class='button-2 estimate-shipping-button']").describe("Estimate Shiping button");

        this.IAgree_checkbox = page.locator("//input[@name='termsofservice']").describe("I Agree Checkbox");
        this.checkOut_btn = page.locator("//button[@class='button-1 checkout-button']").describe("Checkout");

        this.billingHeader = page.locator("//li[@class='tab-section allow active']//h2").describe("Billing Header");
        this.billing_Country = page.locator("//select[@id='BillingNewAddress_CountryId']").describe("Billing Country");
        //this.billing_State = page.locator("//*[@id='BillingNewAddress_StateProvinceId']").describe("Billing State");
        this.billing_city = page.locator("//input[@id='BillingNewAddress_City']").describe("Billing City");
        this.billing_Address1 = page.locator("//input[@id='BillingNewAddress_Address1']").describe("Billing Address1");
        this.billing_Zip = page.locator("//input[@id='BillingNewAddress_ZipPostalCode']").describe("Billing Zip Code");
        this.billing_Phone = page.locator("//input[@id='BillingNewAddress_PhoneNumber']").describe("Billing Address");
        this.continue_btn = page.locator("//*[@id='billing-buttons-container']/input").describe("Continue Button");
        
        this.cod = page.locator("//*[@id='paymentmethod_0']").describe("Cash On Delivery");
        this.codMessage = this.page.locator('//*[@id="checkout-payment-info-load"]/div/div/div[1]/table/tbody/tr/td/p');

        this.confirm_btn = page.locator("//*[@id='confirm-order-buttons-container']/input").describe("Confrim Button");

        this.orderConfirmation_msg = page.locator("//div[@class='title']").describe("Order confirmation Message");
        this.orderID = page.locator("//ul[@class='details']//li[1]").describe("Order ID");
        this.orderDetails = page.locator("//a[contains(text(), 'Click here for order details.')]").describe("Order Details Link");
        this.orderDetailsPage = page.locator("//div[@class='page-body']").describe("Order Details page");
    }
    async checkout(userData){
        
        await this.page.goto(this.homeurl);
       // await this.selectCountry.selectOption({ value: "41" });

        await this.selectCountry.selectOption({ label: 'India' });
        
        await this.zip.fill(userData.zip);
       // await this.zip.fill(faker.location.zipCode);
        await this.estimate_shipping.click();
        await this.IAgree_checkbox.check();
        await this.checkOut_btn.click();
    }

    async checkout_Billing(userData){
        await expect(this.billingHeader).toHaveText("Billing address");
        const billingLabel = this.page.locator('//*[@id="checkout-billing-load"]/div/div[1]/label');
        const billingDropdown = this.page.locator('//*[@id="billing-address-select"]');

        if (await billingLabel.isVisible()) {
            console.log("Billing form is visible. Selecting 'New Address'...");

        // Wait until the dropdown is visible
        await billingDropdown.waitFor({ state: 'visible', timeout: 6000 });


        // Get the currently selected option's text
        const selectedText = await billingDropdown.locator('option:checked').textContent();

        // If selected option is NOT "New Address", select it
        if (selectedText.trim() !== 'New Address') {
            console.log("Selecting 'New Address' from dropdown...");

        // Find the "New Address" option dynamically
        const newAddressOption = billingDropdown.locator('option', { hasText: 'New Address' });

        // Get its value (may be empty string)
        const newAddressValue = await newAddressOption.getAttribute('value') || '';

    // Select "New Address"
    await billingDropdown.selectOption({ value: newAddressValue });

    console.log("'New Address' selected.");
        } else {
            console.log("'New Address' is already selected.");
        }
        //await this.billing_Country.selectOption({ label: userData.country });

        // Wait until the country dropdown is visible and enabled
         await this.billing_Country.waitFor({ state: 'visible' }); 
            //await this.billing_Country.waitFor({ state: 'enabled' }); 
        console.log(await this.billing_Country.isVisible());
        // Select India safely
        
        await this.billing_Country.selectOption({ label: 'India' });
   
       // await this.billing_State.fill(userData.state);
        await this.billing_city.fill(userData.city);
        await this.billing_Address1.fill(userData.address);
        await this.billing_Zip.fill(userData.zip);
        await this.billing_Phone.fill(userData.phone);
        await this.continue_btn.click();        //Billing Address Continue


        await this.page.locator("//*[@id='shipping-buttons-container']/input").click(); //Shipping Address Continue

        await this.page.locator("//*[@id='shipping-method-buttons-container']/input").click(); //Shipping Method Continue
        
          // Check if it's selected
            const isSelected = await this.cod.isChecked();

            if (isSelected) {
                console.log("Payment method COD is selected.");
            } else {
                console.log("Payment method COD is NOT selected.");
            }

            // Optional: Assertion
            await expect(this.cod).toBeChecked();   // will fail the test if not checked
            
            await this.page.locator("//*[@id='payment-method-buttons-container']/input").click();   //Payment Method Continue
            await expect(this.codMessage).toContainText("You will pay by COD");
            //console.log(${+this.codMessage"});

            await this.page.locator("//*[@id='payment-info-buttons-container']/input").click({ force: true });    //Payment Information Continue
            console.log("Payment Methdod Confirmed.");

            //await this.page.locator("//*[@class='button-1 confirm-order-next-step-button']").click({ force: true });    //Order COnfirm Continue
            
            await this.confirm_btn.click();         //Confirm Order.

            await this.page.waitForURL('https://demowebshop.tricentis.com/checkout/completed/');
            console.log("Redirected to completed checkout page successfully!");
        }
    }

        async orderConfirmation(){

           await expect(this.orderConfirmation_msg).toContainText("Your order has been successfully processed!");
           console.log(await this.orderConfirmation_msg.textContent());
           console.log(await this.orderID.textContent());
        }

        async oderDetails(){
            await this.orderDetails.click();
           
            console.log(await this.orderDetailsPage.textContent());

       }
 }

 module.exports = { checkoutPage };