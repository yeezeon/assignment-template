import osmnx as ox
import streamlit as st
import matplotlib.pyplot as plt

# 定義函數來獲取並可視化城市的街道網絡
def get_city_streets(city_name):
    try:
        # 從 OpenStreetMap 獲取街道網絡數據
        graph = ox.graph_from_place(city_name, network_type='drive')
        
        # 自定義地圖樣式，設置背景顏色、街道顏色、線條寬度等
        fig, ax = ox.plot_graph(
            graph, 
            node_size=0,           # 隱藏節點
            figsize=(10, 10),      # 設置圖形大小
            bgcolor='white',       # 設置背景顏色為白色
            edge_color='blue',     # 設置街道顏色為藍色
            edge_linewidth=1.5,    # 設置街道線條的寬度
            edge_alpha=0.9         # 設置街道的透明度
        )
        return fig
    except Exception as e:
        st.error(f"Error retrieving data for {city_name}: {e}")
        return None

# Streamlit Web 應用主程序
def main():
    st.title("City Streets Visualizer")
    
    # 讓用戶輸入城市名稱
    city_name = st.text_input("Enter city name", "New York City")
    
    # 當用戶點擊按鈕時生成街道地圖
    if st.button("Generate Map"):
        st.write(f"Generating street map for {city_name}...")
        fig = get_city_streets(city_name)
        if fig:
            st.pyplot(fig)

# 確保正確縮進 main 函數調用
if __name__ == "__main__":
    main()