from playwright.sync_api import sync_playwright

def verify_site_functionality():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the local server
        page.goto("http://localhost:8000")

        # Wait for snowfall (check if element with class snowflake exists)
        # It takes up to 100ms for the first flake to appear
        page.wait_for_timeout(200)
        snowflakes = page.locator('.snowflake')
        print(f"Snowflakes found: {snowflakes.count()}")

        # Wait for popup to appear (it has 1.5s delay)
        print("Waiting for popup...")
        page.wait_for_timeout(2000)

        # Check popup visibility
        popup = page.locator('#campaign-popup')
        if popup.is_visible():
            print("Popup is visible.")

            # Close popup
            print("Closing popup...")
            page.locator('.close-popup').click()
            page.wait_for_timeout(500)

            if not popup.is_visible():
                 print("Popup closed successfully.")
        else:
            print("Popup is NOT visible.")

        # Check countdown timer
        timer = page.locator('#countdown-timer')
        print(f"Timer text: {timer.inner_text()}")

        # Check visitor count
        visitors = page.locator('#visitor-count')
        print(f"Visitor count: {visitors.inner_text()}")

        # Click the monkey button and handle dialog
        page.on("dialog", lambda dialog: print(f"Dialog message: {dialog.message}") or dialog.accept())

        print("Clicking Monkey Buy Button...")
        page.locator('#btn-buy-monkey').click()

        page.screenshot(path="verification/site_check.png")
        browser.close()

if __name__ == "__main__":
    verify_site_functionality()
