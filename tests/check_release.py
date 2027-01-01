"""Checks that the app can be published: the offline list and the version.

Run from anywhere in the repository. Stage new app files first (git add).
--files-only skips the comparison with origin/main (used by the publishing workflow).
"""
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VERSION_LINE = re.compile(r"VERSION = '([^']+)'")


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True,
                          capture_output=True, encoding='utf-8').stdout


def app_files(*args):
    """Paths relative to app/, without the Markdown notes."""
    names = git('ls-files', '-z', *args, '--', 'app').split('\0')
    return {n.removeprefix('app/') for n in names if n and not n.endswith('.md')}


def version_in(text):
    found = VERSION_LINE.search(text)
    return found.group(1) if found else None


def higher(version, released):
    """Versions are whole numbers, so that older and newer can be told apart."""
    return (version or '').isdecimal() and released.isdecimal() and int(version) > int(released)


def main():
    problems = []
    worker = (ROOT / 'app/sw.js').read_text(encoding='utf-8')
    block = re.search(r'const FILES = \[(.*?)\];', worker, re.S)
    if not block:
        sys.exit('FAIL: no FILES list in app/sw.js')
    entries = re.findall(r"'([^']+)'", re.sub(r'//.*', '', block.group(1)))
    listed = set(entries) - {'./'}
    tracked = app_files() - {'sw.js'}

    # A repeated entry makes the browser refuse to store anything.
    problems += [f'listed twice in sw.js: {f}' for f, n in sorted(Counter(entries).items()) if n > 1]
    problems += [f'not in the sw.js list: {f}' for f in sorted(tracked - listed)]
    problems += [f'in the sw.js list but not tracked by git: {f}' for f in sorted(listed - tracked)]
    problems += [f'not staged yet: {f}' for f in sorted(app_files('--others', '--exclude-standard'))]

    version = version_in((ROOT / 'app/js/version.js').read_text(encoding='utf-8'))
    if version is None or version != version_in(worker):
        problems.append('app/js/version.js and app/sw.js have different versions')

    if '--files-only' not in sys.argv[1:]:
        git('fetch', '--quiet', 'origin', 'main')
        changed = git('diff', '--name-only', 'origin/main', '--', 'app', ':(exclude)app/*.md')
        on_main = git('ls-tree', '--name-only', 'origin/main', 'app/js/version.js')
        released = version_in(git('show', 'origin/main:app/js/version.js')) if on_main else None
        if changed and released is not None and not higher(version, released):
            problems.append(f'app files differ from main, so the version must be higher than '
                            f'{released}; it is {version} (is this branch behind main?)')

    if problems:
        sys.exit('\n'.join(f'FAIL: {p}' for p in problems))
    print(f'PASS: version {version}, {len(listed)} files stored for offline use')


if __name__ == '__main__':
    main()
