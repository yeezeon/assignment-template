# City Streets Visualizer

This project allows users to input any city name and generates the street network of that city using OpenStreetMap data.

## Features

- Input any city name in a web interface.
- Generate a visual map of the city's street network.
- Customizable map style (background color, street color, etc.)

## How to Run the Application

1. **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/city-streets-visualizer.git
    cd city-streets-visualizer
    ```

2. **Install the dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

3. **Run the application**:
    ```bash
    streamlit run app.py
    ```

4. **Use the application**:
    - Open the application in your browser.
    - Enter the name of a city (e.g., "New York City", "Hong Kong").
    - Click "Generate Map" to see the city's street network.

## Customizing the Map

- You can change the map's background color, street color, line width, and transparency by editing the `app.py` file.

### Example Customization:
```python
fig, ax = ox.plot_graph(
    graph, 
    node_size=0, 
    figsize=(10, 10), 
    bgcolor='black',    # Background color
    edge_color='green', # Street color
    edge_linewidth=2.0, # Line width
    edge_alpha=0.8      # Transparency
)