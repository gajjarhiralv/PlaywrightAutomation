import {expect} from "@playwright/test";
import type{Locator,Page} from "@playwright/test";
import {BasePage} from "./BasePage";

export class loginPage extends BasePage{
readonly emailInput:Locator;
readonly passwordInput:Locator;
readonly loginButton:Locator;
readonly rememberMeCheckbox:Locator;
readonly forgetPasswordLink:Locator;
readonly errorMessage:Locator;
readonly dashboardHeader:Locator;
constructor (page:Page){
    super(page);
    this.emailInput=page.getByPlaceholder('Enter Email');
    this.passwordInput=page.getByPlaceholder('Enter Password');
    this.loginButton=page.getByRole('button',{name:'Login'});
    this.rememberMeCheckbox=page.getByLabel('Remember Me');
    this.forgetPasswordLink=page.getByRole('button',{name:'Forget Password?'});
    this.errorMessage=page.locator('.error-message');
    this.dashboardHeader=page.locator('.dashboad-title');
}
    async open():Promise<void>{
       await this.navigate('./login'); 
    }
    async login(email:string,password:string):Promise<void>{
        await this.fill(this.emailInput,email);
        await this.fill(this.passwordInput,password);
        await this.click(this.loginButton);
    }
    async loginWithRememberMe(email:string,password:string):Promise<void>{
        await this.fill(this.emailInput,email);
        await this.fill(this.passwordInput,password);
        await this.check(this.rememberMeCheckbox);
        await this.click(this.loginButton);
    }
    async clickForgetPassword():Promise<void>{
        await this.click(this.forgetPasswordLink);
    }
    async verifyLoginSuccessful():Promise<void>{
        await expect(this.dashboardHeader).toBeVisible();
    }
    async verifyLoginFailed(message:string):Promise<void>{
        await expect(this.errorMessage).toHaveText(message);
    }

}
