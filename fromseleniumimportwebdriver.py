from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

# Setup WebDriver
driver = webdriver.Chrome(ChromeDriverManager().install())
driver.get('https://www.windy.com/45.408/11.873/meteogram?waves,2024092700,44.916,11.659,8,m:eT6agvf')

try:
    # Wait for up to 30 seconds for the element to be present in the DOM
    element = WebDriverWait(driver, 30).until(
        EC.presence_of_element_located((By.XPATH, '//*[@id="plugin-radiosonde"]/div[2]/div[4]/p[2]'))
    )
    print(element.text)  # Output the text of the element
except Exception as e:
    print(f"Error: {e}")
finally:
    driver.quit()