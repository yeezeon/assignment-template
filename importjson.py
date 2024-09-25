import json
import matplotlib.pyplot as plt

# Load JSON data from the file
with open('/Users/yeezeon/Documents/windy.json', 'r') as file:
    data = json.load(file)

# Extract relevant data
heights = []
temperatures = []

for feature in data['features']:
    heights.append(feature['properties']['gpheight'])
    temperatures.append(feature['properties']['temp'] - 273.15)  # Convert from Kelvin to Celsius

# Plotting temperature vs height
plt.figure(figsize=(10, 6))
plt.plot(temperatures, heights, marker='o', linestyle='-', color='b')
plt.xlabel('Temperature (°C)')
plt.ylabel('Height (m)')
plt.title('Temperature vs Height')
plt.grid(True)
plt.show()