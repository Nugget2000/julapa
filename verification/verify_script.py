from playwright.sync_api import sync_playwright

def verify_changes():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Verify index.html
        print("Navigating to index.html...")
        page.goto("http://localhost:8000/index.html")

        # Wait for the snowflake container
        print("Waiting for snow container...")
        page.wait_for_selector("#snow-container")

        # Wait for a snowflake to appear (proves JS is running)
        print("Waiting for snowflakes...")
        try:
            page.wait_for_selector(".snowflake", timeout=5000)
            print("Snowflakes detected! JS is running.")
        except Exception as e:
            print("Snowflakes NOT detected.")
            raise e

        # Take screenshot of index
        page.screenshot(path="verification/index_verified.png")

        # Verify GDPR page
        print("Navigating to gdpr.html...")
        page.goto("http://localhost:8000/gdpr.html")

        # Wait for snowflakes on GDPR page
        print("Waiting for snowflakes on GDPR page...")
        try:
            page.wait_for_selector(".snowflake", timeout=5000)
            print("Snowflakes detected on GDPR page! JS is running.")
        except Exception as e:
            print("Snowflakes NOT detected on GDPR page.")
            raise e

        page.screenshot(path="verification/gdpr_verified.png")

        print("Verification complete.")
        browser.close()

if __name__ == "__main__":
    verify_changes()
