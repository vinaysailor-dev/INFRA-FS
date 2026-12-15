import http.server, functools, os, socket, webbrowser
here = os.path.dirname(os.path.abspath(__file__))
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=here)
for port in range(8000, 8020):
    try:
        server = http.server.ThreadingHTTPServer(("0.0.0.0", port), handler)
        break
    except OSError:
        pass
else:
    raise SystemExit("No free port between 8000 and 8019")
url = "http://localhost:%d/" % port
print("Viewer:", url)
try:
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.connect(("10.255.255.255", 1))
    print("Same network ke dusre device se: http://%s:%d/" % (s.getsockname()[0], port))
except OSError:
    pass
print("Band karne ke liye ye window band karo.")
webbrowser.open(url)
server.serve_forever()
