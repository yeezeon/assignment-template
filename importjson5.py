import json

# Load the JSON data
with open('/Users/yeezeon/Documents/windy.json', 'r') as file:
    data = json.load(file)

# Debugging: Print the keys inside 'properties' to find the correct field names
for feature in data['features']:
    print(feature['properties'].keys())

# Example of how the final extraction could look once the correct keys are identified
# altitudes = [feature['properties']['correct_key_for_gpheight'] for feature in data['features']]
# temperatures = [feature['properties']['correct_key_for_temp'] for feature in data['features']]