import sys
import os
import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options

# Extract CLI arguments
sending_from, sending_to, postcode, weight, length, height, width = sys.argv[1:8]

# Use a relative path to the chromedriver inside the 'drivers' folder
base_dir = os.path.dirname(os.path.abspath(__file__))
chrome_driver_path = os.path.join(base_dir, '..', 'drivers', 'chromedriver.exe')

# Setup Chrome options
chrome_options = Options()
chrome_options.add_argument("--headless")
chrome_options.add_argument("--window-size=1920,1080")

# Initialize WebDriver
service = Service(chrome_driver_path)
driver = webdriver.Chrome(service=service, options=chrome_options)

try:
    driver.get("https://www.fastway.co.za/tools/quick-quote/")
    wait = WebDriverWait(driver, 50)

    # Input values
    driver.find_element(By.ID, "SendingFrom").send_keys(sending_from)
    driver.find_element(By.ID, "SendingTo").send_keys(sending_to)
    driver.find_element(By.ID, "Postcode").send_keys(postcode)
    driver.find_element(By.ID, "Weight").send_keys(weight)
    driver.find_element(By.ID, "Length").send_keys(length)
    driver.find_element(By.ID, "Height").send_keys(height)
    driver.find_element(By.ID, "Width").send_keys(width)

    driver.find_element(By.ID, "qq-button").click()

    # Wait for quote table to load
    wait.until(EC.presence_of_element_located((By.ID, "qquote_tble")))
    time.sleep(5)  # give extra time for quote to load

    # Scrape first quote that starts with "R"
    quote_element = driver.find_element(By.XPATH, "//table[@id='qquote_tble']//td[contains(text(), 'R')]")
    quote_text = quote_element.text.strip()

    # Extract the two values from the quote (e.g., "R125 - R130")
    if ' - ' in quote_text:
        quote_range = quote_text.split(' - ')
        try:
            lower_value = float(quote_range[0].replace('R', '').strip())
            upper_value = float(quote_range[1].replace('R', '').strip())

            # Calculate the average of the two values
            average_quote = (lower_value + upper_value) / 2
            print(f"Average quote: R{average_quote:.2f}")

        except ValueError:
            print("Error: Unable to parse quote values.")
    else:
        print(f"Single quote value: {quote_text}")

except Exception as e:
    print("Error occurred:", str(e))
    driver.save_screenshot("error_debug.png")  # Helps with debugging
finally:
    driver.quit()
