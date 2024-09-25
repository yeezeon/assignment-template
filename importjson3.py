import json
import matplotlib.pyplot as plt

# Load the JSON data
with open('/Users/yeezeon/Documents/windy.json', 'r') as file:
    data = json.load(file)

# Extract relevant fields
altitudes = [feature['properties']['gpheight'] for feature in data['features']]
temperatures = [feature['properties']['temp'] for feature in data['features']]
pressures = [feature['properties']['pressure'] for feature in data['features']]

# Set up the figure and axis with an artistic design
plt.figure(figsize=(10, 6))
plt.plot(altitudes, temperatures, label='Temperature (K)', color='orange', linestyle='-', marker='o')
plt.plot(altitudes, pressures, label='Pressure (hPa)', color='blue', linestyle='--', marker='x')

# Artistic enhancements
plt.title('Altitude vs Temperature and Pressure', fontsize=16, weight='bold', color='darkblue')
plt.xlabel('Altitude (m)', fontsize=12, color='green')
plt.ylabel('Values', fontsize=12, color='green')
plt.grid(True, linestyle='--', alpha=0.6)
plt.legend()
plt.tight_layout()

# Save the figure
plt.savefig('windy_visualization.png')
plt.show()