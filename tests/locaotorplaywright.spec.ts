import {test,expect,Locator } from "@playwright/test";

test("playwright ----Lcoator",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.getByRole("textbox",{name:"Username"}).fill("dad -asdasd");

await page.getByRole("button",{name:"Primary Action"}).click();
await page.getByRole("checkbox",{name:"Accept terms"}).check();


await page.getByRole("link",{name:"Home"}).first().click();
await page.goBack();
const text1=await page.getByText("List item 1").innerText();
 console.log(text1); 

 await page.getByLabel("Email Address").fill("alalalal");
 await page.getByPlaceholder("Phone number (xxx-xxx-xxxx)").fill("5555555");

 await page.getByAltText("logo image").isVisible();

                  const  prize=await page.getByTestId("product-price").allInnerTexts()
                  for(const p of prize)
                  {
                    console.log(parseInt(p.replace("$","")));
                  }


  // broken link validation
   const links = await page.locator('#broken-links a');  
       for(let i=0;i< await links.count();i++)
        {
                 let   href=await links.nth(i).getAttribute('href');
                 if (href) {
        const response = await page.request.get(href);

        console.log(`${href} --> ${response.status()}`);
    }
        }  


// drag and drop  box
 const source =await page.getByText('Drag me to my target').dragTo(await page.getByText('Drop here'));

// drag slider 
const slider = page.locator('.ui-slider-handle').first();

const box = await slider.boundingBox();

if (box) {
    await page.mouse.move(
        box.x + box.width / 2,
        box.y + box.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        box.x + 100,
        box.y + box.height / 2
    );

    await page.mouse.up();
}
await page.waitForTimeout(4000);
});