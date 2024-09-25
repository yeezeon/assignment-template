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
        time.sleep(15)  # 等待页面加载
        
        # 使用提供的 XPath 抓取温度数据
        WebDriverWait(driver, 20).until(
            EC.presence_of_element_located((By.XPATH, '//*[@id="leaflet-map"]/div[1]/div[4]/div[1]/div/div[1]/div[2]'))
        )
        
        # 打印页面 HTML 源码，调试用
        print(driver.page_source)
        
        # 使用 XPath 提取数据
        page_source = driver.page_source
        tree = html.fromstring(page_source)
        temperature_data = tree.xpath('//*[@id="leaflet-map"]/div[1]/div[4]/div[1]/div/div[1]/div[2]/text()')
        time_data = [time.strftime("%Y-%m-%d %H:%M:%S")]  # 当前时间
        
        # 构建数据结构
        data = [{"time": time_data[0], "temperature": temp.strip()} for temp in temperature_data]
        return data

    except Exception as e:
        print(f"Error fetching data: {e}")
        return []
    
    finally:
        driver.quit()  # 关闭浏览器

# 保存数据到 JSON 文件
def save_data(data):
    with open('weather_data.json', 'w') as f:
        json.dump(data, f)

# 可视化温度数据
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

# 主程序执行逻辑
if __name__ == "__main__":
    weather_data = fetch_weather_data()
    if weather_data:
        save_data(weather_data)
        plot_weather_data(weather_data)
    else:
        print("No data available.")