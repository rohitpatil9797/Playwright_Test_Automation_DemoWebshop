const { expect } = require('@playwright/test');

class OrdersPage {
 
    /**
     * @param {Page} page
     */
    //Constructor called to memory creation for the objects
    constructor(page) {
        this.page = page;
        this.orders_btn1 = page.locator("//div[@class='column my-account']//a[text()='Orders']").describe("Order Button from Footbar");
        this.orders_btn2 = page.locator("//div[@class='listbox']//a[text()='Orders']").describe('Orders Button from Listbox');

        this.header = page.locator("//input[@id='Password']").describe('Header');
        this.orderOverview = page.locator("//div[@class='order-overview']").describe("Order Overview");
    
}
 
//Methods created
    async goto() {      
        await this.orders_btn1.click();     //Click on Orders btn and first check the Header
        try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("My account - Orders");
                console.log("Header  matched: My account - Orders");
            }
        catch (error) 
            {
                console.log(" Text did NOT match");
            }

}
//Check order Count
// async check_order_count(){
        //     const orders = this.page.locator("//div[@class='order-list']/div");
        //     const count = await orders.count();
        //     console.log(`Total number of orders: ${count}`);
        // }

        
//printing all orderId's
async printAllOrderIDs() {
    const orderBlocks = this.page.locator("//div[contains(@class, 'section order-item')]");
    const orderscount = await orderBlocks.count();      //Orders Count by count() method
    let firstOrderID = null;        //Values will changes so datatype is let

    for (let i = 0; i < orderscount; i++) {
        const order = orderBlocks.nth(i);       //current order
        // Order ID
        const fullText = await order.locator("strong:has-text('Order Number')").textContent();      
        const match = fullText.match(/\d+/);
        const orderID = match ? match[0] : "No ID found";
        //Order status inside same order
        const statusText = await order.locator("//ul//li[contains(text(),'Order status')]").textContent();
        console.log(` ${i + 1}: ${orderID} | Status = ${statusText.trim()}`);       //Print order ID and Status

        if (i === 0) firstOrderID = orderID;
    }

    return firstOrderID;
}

//Click on particular Order ID and click on Details button
    async clickDetailsByOrderID(orderID) {

        const orderBlock = this.page.locator(`//div[contains(@class, 'section order-item')][.//strong[contains(text(), 'Order Number: ${orderID}')]]`);
        const count = await orderBlock.count();

        if (count === 0) {
            console.log(`\n No order found with Order Number: ${orderID}`);
            return;
        }

        const detailsButton = orderBlock.locator("//input[@value='Details']");
        // Click the Details button
        await detailsButton.click();

        console.log(`\nClicked Details button for Order Number: ${orderID}`);

        //order overview
        const overviewText = await this.orderOverview.textContent();
        console.log(overviewText);
}



} 
module.exports = { OrdersPage };
 