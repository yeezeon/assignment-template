import json

# Load the JSON data
with open('/Users/yeezeon/Documents/windy.json', 'r') as file:
    data = json.load(file)

# Prepare to collect heights
heights = []

# Iterate over the features in the JSON data
for feature in data['features']:
    # Safely get the 'gpheight' value, using None or a default if the key is missing
    height = feature['properties'].get('gpheight', None)
    if height is not None:
        heights.append(height)

# Output the heights (or do something with the heights)
print(heights)