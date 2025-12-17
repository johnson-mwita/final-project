import urllib.request
import urllib.error

url = 'http://127.0.0.1:8000/'
try:
    resp = urllib.request.urlopen(url)
    print(resp.read().decode('utf-8'))
except urllib.error.HTTPError as e:
    print(e.read().decode('utf-8'))
except Exception as ex:
    print('ERROR:', ex)
