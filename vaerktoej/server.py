#!/usr/bin/env python3
"""Viser spillet på denne computer: python3 vaerktoej/server.py [--aabn] [--telefon] [port]

--aabn     åbner spillet i browseren
--telefon  lader også en telefon på samme wi-fi åbne spillet
Kun spillets egne mapper kan hentes. Browseren gemmer intet, så en ændring ses, når siden genindlæses.
"""
import hashlib, http.server, os, posixpath, socket, socketserver, sys, urllib.parse, urllib.request, webbrowser

ROD = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPPER = ('index.html', 'kurver.html', 'css', 'js')
FORSIDE = '/index.html'
MAERKE = hashlib.sha256(ROD.encode()).hexdigest()[:12]  # kender denne mappes spil fra en anden kopi


class Spil(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2'}

    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROD, **k)

    def send_head(self):
        sti = posixpath.normpath(urllib.parse.unquote(urllib.parse.urlsplit(self.path).path))
        if sti == '/':
            self.send_response(302)
            self.send_header('Location', FORSIDE)
            self.end_headers()
            return None
        if sti.split('/')[1] not in MAPPER:
            self.send_error(404)
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Astas-Orangeri', MAERKE)
        super().end_headers()

    def log_message(self, *a):
        pass


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128
    def server_bind(self):  # uden opslag af computerens navn, som kan tage mange sekunder på en Mac
        socketserver.TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address[:2]


def paa_porten(port):
    """None, hvis porten er ledig. Ellers mærket fra det spil, der svarer, eller en tom tekst."""
    try:
        socket.create_connection(('127.0.0.1', port), 1).close()
    except OSError:
        return None
    try:
        direkte = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        with direkte.open(f'http://127.0.0.1:{port}{FORSIDE}', timeout=2) as svar:
            return svar.headers.get('X-Astas-Orangeri', '')
    except OSError:
        return ''


def wifi_adresse():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('192.0.2.1', 9))  # sender intet, men viser hvilken adresse computeren bruger
        return s.getsockname()[0]
    except OSError:
        return None
    finally:
        s.close()


def main():
    valg = sys.argv[1:]
    telefon = '--telefon' in valg
    tal = [int(v) for v in valg if v.isdigit()]
    server = None
    # Gemte spil hører til adressen, så den samme port bruges, når den er ledig
    for port in tal or range(8865, 8875):
        optaget = paa_porten(port)
        if optaget == MAERKE:
            if telefon:
                sys.exit('Spillet kører allerede. Luk det andet vindue, og prøv igen.')
            print(f'Spillet kører allerede: http://localhost:{port}')
            if '--aabn' in valg:
                webbrowser.open(f'http://localhost:{port}')
            return
        if optaget is not None:
            continue
        try:
            server = Server(('' if telefon else '127.0.0.1', port), Spil)
            break
        except OSError:
            continue
    if not server:
        sys.exit('Spillet kunne ikke starte, fordi porten er optaget. Luk den anden udgave, og prøv igen.')
    adresse = f'http://localhost:{port}'
    print(f'Spillet kører: {adresse}', flush=True)
    if telefon:
        ip = wifi_adresse()
        print(f'På telefonen: http://{ip}:{port}' if ip else 'Computeren er ikke på et netværk.', flush=True)
    print('Luk vinduet, eller tryk Ctrl+C, for at stoppe.', flush=True)
    if '--aabn' in valg:
        webbrowser.open(adresse)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print()


if __name__ == '__main__':
    main()
