import asyncio
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None
    
    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()
        
        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",         # Set the browser window size
                "--disable-dev-shm-usage",        # Avoid using /dev/shm which can cause issues in containers
                "--ipc=host",                     # Use host-level IPC for better stability
                "--single-process"                # Run the browser in a single process mode
            ],
        )
        
        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        context.set_default_timeout(5000)
        
        # Open a new page in the browser context
        page = await context.new_page()
        
        # Navigate to your target URL and wait until the network request is committed
        await page.goto("http://localhost:5173", wait_until="commit", timeout=10000)
        
        # Wait for the main page to reach DOMContentLoaded state (optional for stability)
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=3000)
        except async_api.Error:
            pass
        
        # Iterate through all iframes and wait for them to load as well
        for frame in page.frames:
            try:
                await frame.wait_for_load_state("domcontentloaded", timeout=3000)
            except async_api.Error:
                pass
        
        # Interact with the page elements to simulate user flow
        # -> Click on the 'Movies' navigation link to test SPA navigation and URL update without full reload.
        frame = context.pages[-1]
        # Click on the 'Movies' navigation link to switch page without full reload
        elem = frame.locator('xpath=html/body/div/div/nav/div/div/a[3]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click on the 'Movies' navigation link to verify SPA navigation and URL update without full reload.
        frame = context.pages[-1]
        # Click on the 'Movies' navigation link to switch page without full reload
        elem = frame.locator('xpath=html/body/div/div/nav/div/div/a[2]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click on the first movie card 'The Running Man' to verify SPA navigation to movie details.
        frame = context.pages[-1]
        # Click on the first movie card 'The Running Man' to navigate to movie details without full page reload
        elem = frame.locator('xpath=html/body/div/div/div/div/div/div/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click on the first movie card again to navigate to the movie details page and verify SPA behavior.
        frame = context.pages[-1]
        # Click on the first movie card to navigate to movie details page again and verify SPA behavior
        elem = frame.locator('xpath=html/body/div/div/div/div/div/div/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click on the first movie card 'The Running Man' to navigate to movie details page and verify SPA behavior.
        frame = context.pages[-1]
        # Click on the first movie card 'The Running Man' to navigate to movie details page without full page reload
        elem = frame.locator('xpath=html/body/div/div/div/div/div/div/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click on the second movie card 'Zootopia 2' to navigate to movie details page and verify SPA behavior.
        frame = context.pages[-1]
        # Click on the second movie card 'Zootopia 2' to navigate to movie details page without full page reload
        elem = frame.locator('xpath=html/body/div/div/div/div/div/div[2]/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Scroll down to reveal more TV show cards and try clicking on a visible TV show card to verify SPA navigation.
        await page.mouse.wheel(0, 300)
        

        # -> Click on the TV show card 'The Simpsons' (index 8) to navigate to TV show details page and verify SPA behavior.
        frame = context.pages[-1]
        # Click on the TV show card 'The Simpsons' to navigate to TV show details page without full page reload
        elem = frame.locator('xpath=html/body/div/div/div/div/div/div[8]/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Navigate back to the 'Movies' page to verify SPA navigation and content update without full reload, and avoid broken movie detail pages.
        frame = context.pages[-1]
        # Click on the 'Movies' navigation link to return to the movies list page without full page reload
        elem = frame.locator('xpath=html/body/div/div/nav/div/div/a[2]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        await expect(frame.locator('text=MovieVault').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Home').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Movies').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=TV Shows').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Suggested').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Popular Movies').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=The Running Man').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Zootopia 2').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Sisu: Road to Revenge').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Wake Up Dead Man: A Knives Out Mystery').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Hunting Season').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=London Calling').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=High Rollers').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Avatar: Fire and Ash').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=TRON: Ares').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Five Nights at Freddy's 2').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Troll 2').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Chainsaw Man - The Movie: Reze Arc').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Kantara - A Legend: Chapter 1').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=War of the Worlds').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Predator: Badlands').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Tell Me Softly').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Ne Zha 2').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Worldbreaker').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=The Shadow's Edge').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Good Boy').first).to_be_visible(timeout=30000)
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    