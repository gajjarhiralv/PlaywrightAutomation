import {expect} from '@playwright/test';
import type {Locator,Page} from '@playwright/test';

export class BasePage{
    protected readonly page:Page;
    constructor(page:Page){
        this.page=page
    }
    async navigate(url:string):Promise<void>{
        await this.page.goto(url);
    }
    async click(Locator:Locator):Promise<void>{
        await Locator.click();
    }
    async fill(locator:Locator,value:string):Promise<void>{
        await locator.fill(value);
    }
        async type(locator:Locator,value:string):Promise<void>{
            await locator.pressSequentially(value);
        }
        async clear(locator:Locator):Promise<void>{
            await locator.clear();
        }
        async getText(locator:Locator):Promise<string>{
            return(await locator.textContent())?? '';
        }
        async isVisible(locator:Locator):Promise<boolean>{
            return await locator.isVisible();
        }
        async hover(locator:Locator):Promise<void>{
            await locator.hover();
        }
        async doubleClick(locator:Locator):Promise<void>{
            await locator.dblclick();
        }
        async rightClick(locator:Locator):Promise<void>{
            await locator.click({button:'right'});
        }
        async check(locator:Locator):Promise<void>{
            await locator.click();      
        }
        async uncheck(locator:Locator):Promise<void>{
            await locator.uncheck();
        }
        async scrollIntoView(locator:Locator):Promise<void>{
            await locator.scrollIntoViewIfNeeded();
        }
        async waitForVisible(locator:Locator):Promise<void>{
            await expect(locator).toBeVisible();
        }
        async waitForHidden(locator:Locator):Promise<void>{
            await expect(locator).toBeHidden();
        }
        async waitForPageLoad(locator:Locator):Promise<void>{
            await this.page.waitForLoadState('networkidle');
        }
        async getTitle(locator:Locator):Promise<string>{
           return await this.page.title();
        }
        async getCurrentUrl(locator:Locator):Promise<string>{
            return await this.page.url();
        }
    }

