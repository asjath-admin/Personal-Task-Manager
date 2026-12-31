"""Package the committed project without dependencies or build output."""
from pathlib import Path
import io
import json
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]

def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)

def main():
    if git('status', '--porcelain').strip():
        raise SystemExit('Commit the final source and evidence before packaging.')
    commit = git('rev-parse', 'HEAD').decode().strip()
    output = ROOT / 'output' / 'submission'
    output.mkdir(parents=True, exist_ok=True)
    folder = output / f'Personal-Task-Manager_{commit[:8]}'
    folder.mkdir(exist_ok=True)
    archive = git('archive', '--format=zip', 'HEAD')
    with zipfile.ZipFile(io.BytesIO(archive)) as source:
        source.extractall(folder)
    submission = (
        'Repository: https://github.com/asjath-admin/Personal-Task-Manager\n'
        'Deployment: https://asjath-admin.github.io/Personal-Task-Manager/\n'
        f'Final commit: {commit}\n'
    )
    (ROOT / 'submission.txt').write_text(submission, encoding='utf-8')
    (folder / 'submission.txt').write_text(submission, encoding='utf-8')
    (folder / 'Coursework_Evidence.pdf').write_bytes((folder / 'evidence' / 'Coursework_Evidence.pdf').read_bytes())
    (folder / 'BEFORE-SUBMISSION.txt').write_text(
        'Student details were omitted by request. Add the required cover details, rename '
        'Coursework_Evidence.pdf to StudentNumber_Evidence.pdf and review/personalise the '
        'AI-assisted reflection before university submission. The evidence status report '
        'identifies any remaining screenshot-format requirements. No Blackboard upload has been made.\n',
        encoding='utf-8',
    )
    target = output / 'Personal-Task-Manager_Coursework.zip'
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as package:
        for file in sorted(folder.rglob('*')):
            if file.is_file():
                package.write(file, file.relative_to(folder))
    with zipfile.ZipFile(target) as package:
        names = package.namelist()
        assert not any(name.startswith(('node_modules/', 'dist/', '.git/')) for name in names)
        assert commit in package.read('submission.txt').decode()
        assert package.read('Coursework_Evidence.pdf').startswith(b'%PDF-')
    (output / 'release.json').write_text(json.dumps({
        'commit': commit, 'zip': str(target), 'folder': str(folder), 'files': len(names),
    }, indent=2), encoding='utf-8')
    print(f'Commit: {commit}\nZIP: {target}\nFolder: {folder}\nFiles: {len(names)}')

if __name__ == '__main__':
    main()
