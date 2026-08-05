import {test} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';
test.describe('Login Module',()=>{
    let loginPage:LoginPage;
    test.beforeEach(async({page})=>{
        loginPage=new LoginPage(page);
        await loginPage.open();
    });
    test.afterEach(async({page})=>{
        await page.close();
    });
    test('valid user should login successful',async()=>{
        await loginPage.login('hiral@test.com','password123');
        await loginPage.verifyLoginSuccessful();
    });
    test('Invalid Password should dislay error',async()=>{
await loginPage.login('hiral@test.com','wrong password');
await loginPage.verifyLoginFailed('Invalid Email or Password ')
    });

});