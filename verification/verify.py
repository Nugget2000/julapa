from playwright.sync_api import sync_playwright

def verify_frontend():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Test index.html
        print("Navigating to index.html...")
        page.goto("http://localhost:8000/index.html")

        # Verify title
        print(f"Page title: {page.title()}")

        # Verify snow effect (check for presence of .snowflake elements)
        print("Waiting for snow to appear...")
        try:
            page.wait_for_selector(".snowflake", timeout=5000)
            print("Snowflakes detected!")
        except Exception as e:
            print(f"Error waiting for snowflakes: {e}")

        # Verify Visitor Counter
        try:
            count = page.locator("#visitor-count").inner_text()
            print(f"Visitor count detected: {count}")
        except Exception as e:
             print(f"Error reading visitor count: {e}")

        # Click CTA and check for alert
        print("Checking CTA button...")

        # We need to handle the dialog (alert)
        def handle_dialog(dialog):
            print(f"Alert message: {dialog.message}")
            dialog.dismiss()

        page.on("dialog", handle_dialog)

        # Click the hero CTA
        try:
            page.click(".hero .cta-button")
            print("Hero CTA clicked successfully.")
        except Exception as e:
            print(f"Error clicking Hero CTA: {e}")

        # Wait a bit for the popup to potentially appear (it has a 1.5s delay)
        print("Waiting for popup...")
        try:
            page.wait_for_selector("#campaign-popup", state="visible", timeout=3000)
            print("Popup appeared!")

            # Click popup CTA
            page.click(".popup-cta")
            print("Popup CTA clicked successfully.")

            # Close popup
            page.click(".close-popup")
            print("Popup close button clicked.")

            # Verify popup is hidden
            page.wait_for_selector("#campaign-popup", state="hidden")
            print("Popup hidden successfully.")

        except Exception as e:
            print(f"Popup interaction error: {e}")

        page.screenshot(path="verification/index_verified.png")
        print("Screenshot saved to verification/index_verified.png")

        # Test gdpr.html
        print("Navigating to gdpr.html...")
        page.goto("http://localhost:8000/gdpr.html")

        # Verify snow effect on GDPR page
        print("Waiting for snow on GDPR page...")
        try:
            page.wait_for_selector(".snowflake", timeout=5000)
            print("Snowflakes detected on GDPR page!")
        except Exception as e:
             print(f"Error waiting for snowflakes on GDPR page: {e}")

        page.screenshot(path="verification/gdpr_verified.png")
        print("Screenshot saved to verification/gdpr_verified.png")

        browser.close()

if __name__ == "__main__":
    verify_frontend()
