import { test, expect } from '@playwright/test';

import  getUserData  from './userData.js'; 
import { LoginPage } from '../POM/logInPage.js';
import { RegisterPage } from '../POM/registerPage.js';
import {  HomePage } from '../POM/HomePage.js';
import { checkoutPage } from '../POM/checkout.js';
import { footerPage } from '../POM/footer.js';
import { OrdersPage } from '../POM/orders.js';
import { sidebarPage } from '../POM/sidebar.js';
import { headerPage } from '../POM/headerBar.js';


const base_url = "https://demowebshop.tricentis.com/" ;
const userData =  getUserData();

test('Web Shop Register with '+userData.email ,async({ page }) =>
{
    //const userData =  getUserData();            //Getting  data from userData from Faker
    const register = new RegisterPage(page);        
    await page.goto(base_url);
    await register.goto_register();
    await register.select_gender(userData.gender);
    await register.user_enters_Firstname(userData.firstName);
    await register.user_enters_lastName(userData.lastName);
    await register.user_enters_email(userData.email);
    await register.user_enters_password(userData.password);
    await register.clicks_register(userData.email);
});


test.beforeEach('Web Shop Login', async ({ page }) => {

const email = "aaaabbbb1234@gmail.com";
const password = "123456789";

    await page.goto(base_url);
    const Login = new LoginPage(page);
    await Login.goto();
    await Login.user_enters_username(email);
    await Login.user_enters_password(password);
    await Login.user_clicks_login(email);        //Logged in
 
});

test('Login Negative scenario',async({ page })=> {
     const login = new LoginPage(page);
     await login.Login_negative_scenario(userData.email, userData.password);

});

test('Product Search & Filtering', async ({ page })=> {

    const Homepage = new HomePage(page);
    //await Homepage.gotoLandingPage();
    await Homepage.search_ExpensiveComputer();
    //await HomePage.
    await Homepage.check_cart();
    //await Homepage.checkout_Billing(userData);

    const checkout = new checkoutPage(page);
    await checkout.checkout(userData);
    await checkout.checkout_Billing(userData);
    await checkout.orderConfirmation();
    await checkout.oderDetails();

});

//Order Placement
test('Order Placement - Checkout', async ({ page })=> {

    const checkout = new checkoutPage(page);
    await checkout.checkout(userData);
    await checkout.checkout_Billing(userData);
    await checkout.orderConfirmation();
    await checkout.oderDetails();   

});

//Order placmenet and status tracking and checking the first order details
test('Order Placement and Tracking', async ({ page })=> {

    const orders = new OrdersPage(page);
    await orders.goto();
    //await orders.check_order_count();
    await orders.printAllOrderIDs();
    const firstOrderID = await orders.printAllOrderIDs();
    await orders.clickDetailsByOrderID(firstOrderID);       //Checking details of first order
});

//Footer Check - Call it as Regression --Clicking on menus (navigation) & Header Check(Assertion)
test('Footer Check', async ({ page })=> {

    const footer = new footerPage(page);
    await footer.goto();
    await footer.info_section_check();
    await footer.Customer_Service_check();
    await footer.my_Account_check();

});

//Header Bar Check Regression
test ('HeaderBar Check', async({ page })=> {

    const headerBar = new headerPage(page);
    await headerBar.header_Menu_Check();

});

//Regression -- Sidebar 2 navigation check & Header Check(Assertion)
test('Sidebar Regression', async ({ page })=> {

    const sidebar = new sidebarPage(page);
    //await sidebar.goto();
    await sidebar.Categories_section_check();
});


test('Log Out', async ({ page })=> {
    const Loginpage = new LoginPage(page);
    await Loginpage.logout();
    
});