import json
from lxml import html
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

# 初始化 Selenium WebDriver
def setup_selenium():
    options = Options()
    options.headless = False  # 暂时禁用无头模式，方便调试
    service = Service('/opt/homebrew/bin/chromedriver')
    return webdriver.Chrome(service=service, options=options)

# 抓取天气数据
def fetch_weather_data():
    driver = setup_selenium()
    url = 'https://www.windy.com/?49.632,21.709,6'
    
    try:
        driver.get(url)
        time.sleep(15)  # 等待页面完全加载
        
        # 打印页面源代码，帮助调试
        print(driver.page_source)
        
        # 使用你提供的 XPath 抓取数据
        WebDriverWait(driver, 20).until(
            EC.presence_of_element_located((By.XPATH, '/html/body/div[3]/span[5]/div/div[2]/div[2]/div/div[1]/table/tbody/tr[6]'))
        )
        
        # 抓取该表格行中的数据
        page_source = driver.page_source
        tree = html.fromstring(page_source)
        data_row = tree.xpath('/html/body/div[3]/span[5]/div/div[2]/div[2]/div/div[1]/table/tbody/tr[6]/text()')
        
        # 打印抓取到的数据行
        print(data_row)
        
        return data_row

    except Exception as e:
        print(f"Error fetching data: {e}")
        return []
    
    finally:
        driver.quit()  # 关闭浏览器

# 主程序执行逻辑
if __name__ == "__main__":
    weather_data = fetch_weather_data()
    if weather_data:
        print("Weather Data:", weather_data)
    else:
        print("No data available.")