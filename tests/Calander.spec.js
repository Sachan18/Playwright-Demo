import{test,expect} from '@playwright/test';
test('Calender',async({page})=>{
   await page.goto("https://eventhub.rahulshettyacademy.com/login");
   //await page.getByText("Register").click();
   await page.getByPlaceholder("you@email.com").fill("arpitsachan2442@gmail.com");
   await page.getByPlaceholder("••••••").fill('#Simba@2442');
   //await page.getByPlaceholder("Repeat your password").fill('#Simba@2442');
   await page.getByRole("button",{name:'Sign In'}).click();
   await page.getByText("Admin").click();
   await page.getByRole('link', { name: 'Manage Events' }).first().click();
   await page.getByPlaceholder("Event title").fill("Holi party");
   await page.getByPlaceholder("Describe the event…").fill("This a holi party event to play holi with colour and enjoy food");
   await page.locator("#category").selectOption("Festival");
   await page.locator("#city").fill("Noida");
   await page.getByPlaceholder("Venue name & address").fill("Green farmHouse Noida,sector 104");
   await page.getByPlaceholder("0.00").fill("500");
   await page.locator("#total-seats").fill("50");
   await page.locator("input[id='event-date-&-time']").fill("2026-04-24T10:30");
   await page.locator('#add-event-btn').click();
   await page.locator('#nav-events').click();
   // Get all event cards
   const eventCards= await page.locator("[data-testid='event-card']");
   // Verify page loaded (at least one card visible)
   await expect(eventCards.first()).toBeVisible();
   // Get total events
   const count = await eventCards.count();
   console.log("Total events:", count);

   // Loop through events
   for (let i = 0; i < count; i++) 
    {
       const card = eventCards.nth(i);
       const text = await card.textContent();
       console.log(text);
       // Find Holi party event
    if (text.includes("Holi party")) 
        {
          console.log("Holi Party found");
          // Click Book Now inside that card
          await card.getByTestId('book-now-btn').click();
          break;
    }
  }


   
   




});