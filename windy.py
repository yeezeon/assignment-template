import json
from lxml import html
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import matplotlib.pyplot as plt
import time

# Initialize Selenium in headless mode
def setup_selenium():
    options = Options()
    options.headless = True
    service = Service('/path/to/chromedriver')
    return webdriver.Chrome(service=service, options=options)

# Scrape weather data from Windy.com
def fetch_weather_data():
    driver = setup_selenium()
    url = 'https://www.windy.com/?49.632,21.709,6'
    try:
        driver.get(url)
        time.sleep(5)
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.XPATH, '//*[@id="plugin-rhpane-top"]/section/a[6]/div[2]'))
        )
        page_source = driver.page_source
        tree = html.fromstring(page_source)
        temperature_data = tree.xpath('//*[@id="plugin-rhpane-top"]/section/a[6]/div[2]/text()')
        current_time = time.strftime("%Y-%m-%d %H:%M:%S")
        return [{"time": current_time, "temperature": temp.strip()} for temp in temperature_data]
    except Exception as e:
        print(f"Error: {e}")
        return []
    finally:
        driver.quit()

# Save data to a JSON file
def save_data(data):
    with open('weather_data.json', 'w') as f:
        json.dump(data, f)

# Plot weather data
def plot_weather_data(data):
    if not data:
        print("No data to plot")
        return
    times = [item['time'] for item in data]
    temperatures = [float(item['temperature']) for item in data]
    plt.plot(times, temperatures, marker='o', linestyle='-', color='b')
    plt.title('Temperature over Time')
    plt.xlabel('Time')
    plt.ylabel('Temperature (°C)')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.show()

# Main logic
if __name__ == "__main__":
    weather_data = fetch_weather_data()
    if weather_data:
        save_data(weather_data)
        plot_weather_data(weather_data)
    else:
        print("No data available.")