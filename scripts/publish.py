"""Puts the built site (out/) on the server over encrypted FTP. Run by .github/workflows/site.yml.

Each file is sent under another name, its size is checked, and only then does it take the place of
the old one. Build files and films go first, so no page asks for a file that is not there yet.
Nothing on the server is deleted.
"""
import ftplib
import os
import ssl
import sys
from pathlib import Path

OUT = Path("out")
TRIES = 4
# Their names change when their contents change: one that is there with the right size is not sent again.
STEADY = ("_next/static/", "film/")


class Server(ftplib.FTP_TLS):
    """Many servers accept the data connection only in the TLS session of the control connection."""

    def ntransfercmd(self, cmd, rest=None):
        conn, size = ftplib.FTP.ntransfercmd(self, cmd, rest)
        if self._prot_p:
            conn = self.context.wrap_socket(conn, server_hostname=self.host, session=self.sock.session)
        return conn, size


def connect() -> Server:
    server = Server(context=ssl.create_default_context(cafile=os.environ.get("FTP_CA")), timeout=40)
    server.connect(os.environ["FTP_HOST"], int(os.environ.get("FTP_PORT") or 21))
    server.login(os.environ["FTP_USER"], os.environ["FTP_PASSWORD"])
    server.prot_p()
    server.voidcmd("TYPE I")
    # The account must open in the folder of the site: stop if its home page is not there.
    server.size("index.html")
    return server


def size_of(server: Server, name: str) -> int | None:
    try:
        server.voidcmd("TYPE I")
        return server.size(name)
    except ftplib.error_perm:
        return None


def make_folder(server: Server, folder: str, known: set[str]) -> None:
    parts = folder.split("/") if folder else []
    for end in range(1, len(parts) + 1):
        path = "/".join(parts[:end])
        if path in known:
            continue
        try:
            server.mkd(path)
        except ftplib.error_perm:
            pass  # It is there already. If it is not, sending the file says so.
        known.add(path)


def send(server: Server, name: str) -> bool:
    file = OUT / name
    size = file.stat().st_size
    if name.startswith(STEADY) and size_of(server, name) == size:
        return False
    folder, _, short = name.rpartition("/")
    new = f"{folder}/{short}.new" if folder else f"{short}.new"
    with file.open("rb") as data:
        server.storbinary(f"STOR {new}", data, 65536)
    if size_of(server, new) != size:
        raise EOFError(f"{name} arrived cut short")
    server.rename(new, name)
    return True


def main() -> int:
    if missing := [key for key in ("FTP_HOST", "FTP_USER", "FTP_PASSWORD") if not os.environ.get(key)]:
        print(f"::error::Add these repository secrets first: {', '.join(missing)}")
        return 1
    names = [path.relative_to(OUT).as_posix() for path in OUT.rglob("*") if path.is_file()]
    if "index.html" not in names or ".htaccess" not in names:
        print("::error::The build is not complete")
        return 1
    names.sort(key=lambda name: (not name.startswith(STEADY), name.endswith(".html"), name))
    server, known, sent = connect(), set(), 0
    for name in names:
        for attempt in range(1, TRIES + 1):
            try:
                make_folder(server, name.rpartition("/")[0], known)
                sent += send(server, name)
                break
            except (OSError, EOFError, ftplib.Error) as error:
                if attempt == TRIES:
                    print(f"::error::{name}: {error}")
                    return 1
                print(f"{name}: {error}. Trying again.")
                server.close()
                server = connect()
    server.quit()
    print(f"{sent} files sent, {len(names) - sent} were there already")
    return 0


if __name__ == "__main__":
    sys.exit(main())
