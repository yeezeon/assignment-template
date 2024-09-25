import requests

# Sample URL for API or the webpage you're trying to request
url = "https://api.windy.com/some-endpoint"  # Replace with actual API endpoint or URL
headers = {
    'Authorization': 'Bearer YOUR_API_KEY',  # Add API key if required
    'Content-Type': 'application/json',
}

# Make the request
response = requests.get(url, headers=headers)

# Check the status code
if response.status_code == 200:
    print("Success! Here is the data:")
    print(response.json())  # Assuming it's a JSON response
else:
    print(f"Error: Received status code {response.status_code}")
    print(response.text)  # Print the raw HTML or error message