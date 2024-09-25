from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager

# 创建 ChromeOptions 对象
chrome_options = webdriver.ChromeOptions()

# 设置 ChromeDriver 的路径并通过 Service 类传递
service = Service(ChromeDriverManager().install())

# 使用 Service 和 ChromeOptions 初始化 Chrome 浏览器
driver = webdriver.Chrome(service=service, options=chrome_options)

# 打开 Google 页面
driver.get('https://www.google.com')

# 输出页面标题
print(driver.title)

# 关闭浏览器
driver.quit()