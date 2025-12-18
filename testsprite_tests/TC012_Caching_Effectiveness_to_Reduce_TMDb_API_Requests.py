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
        # -> Perform repeated data fetches on trending and popular movies sections multiple times to test caching.
        frame = context.pages[-1]
        # Click Trending Now button to fetch trending movies data
        elem = frame.locator('xpath=html/body/div/div/div/div[2]/div[2]/h2').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click Popular button to fetch popular movies data for the first time.
        frame = context.pages[-1]
        # Click Popular button to fetch popular movies data for the first time
        elem = frame.locator('xpath=html/body/div/div/div/div[2]/div[4]/div/div/a[9]/div/img').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Look for alternative interactive elements or navigation to trigger Popular movies data fetch.
        await page.mouse.wheel(0, 300)
        

        # -> Click the Popular button to fetch popular movies data for the first time.
        frame = context.pages[-1]
        # Click Popular button to fetch popular movies data for the first time
        elem = frame.locator('xpath=html/body/div/div/div/div[2]/div[4]/div/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Perform second fetch on Trending Now movies by clicking the Trending Now button again.
        frame = context.pages[-1]
        # Click Trending Now button to fetch trending movies data second time
        elem = frame.locator('xpath=html/body/div/div/div/div[2]/div[2]/div/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Perform second fetch on Popular movies by clicking the Popular button again.
        frame = context.pages[-1]
        # Click Popular button to fetch popular movies data second time
        elem = frame.locator('xpath=html/body/div/div/div/div[2]/div[4]/div/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        await expect(frame.locator('text=Trending Now').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Popular').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Now You See Me: Now You Don\'t').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Avatar: Fire and Ash').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=The Running Man').first).to_be_visible(timeout=30000)
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    