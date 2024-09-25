def fetch_weather_data():
    driver = setup_selenium()
    url = 'https://www.windy.com/?49.632,21.709,6'
    
    try:
        driver.get(url)
        time.sleep(10)  # 增加等待时间，确保页面完全加载
        
        # 打印页面源代码，帮助调试
        print(driver.page_source)
        
        # 尝试抓取数据
        WebDriverWait(driver, 20).until(
            EC.presence_of_element_located((By.XPATH, '//*[@id="leaflet-map"]/div[1]/div[4]/div[1]/div/div[1]/div[2]'))
        )
        
        page_source = driver.page_source
        tree = html.fromstring(page_source)
        
        # 尝试抓取温度数据
        temperature_data = tree.xpath('//*[@id="leaflet-map"]/div[1]/div[4]/div[1]/div/div[1]/div[2]/text()')
        time_data = [time.strftime("%Y-%m-%d %H:%M:%S")]  # 当前时间
        
        # 如果抓取成功，将数据存储
        data = [{"time": time_data[0], "temperature": temp.strip()} for temp in temperature_data]
        return data

    except Exception as e:
        print(f"Error fetching data: {e}")
        return []
    
    finally:
        driver.quit()  # 关闭浏览器
