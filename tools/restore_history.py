"""Reassemble the original Git bundle and clone it into a fresh directory."""
from pathlib import Path
import tempfile, hashlib, subprocess, sys
root = Path(__file__).resolve().parents[1]
target = Path(sys.argv[1] if len(sys.argv)>1 else 'site-history').resolve()
if target.exists():
    sys.exit(f'Choose a new directory. Already exists: {target}')
def git(*args):
    return subprocess.check_output(['git', *args],text=True).strip()
with tempfile.TemporaryDirectory() as tmp:
    bundle=Path(tmp)/'site.bundle'
    digest=hashlib.sha256()
    with bundle.open('wb') as out:
        for part in sorted((root/'history').glob('site.bundle.??')):
            data=part.read_bytes()
            digest.update(data)
            out.write(data)
    if digest.hexdigest()!='49e8233dc7fa293139267c57715d9e30042cc878b5f67b1fb3d839c2ac26aabf':
        sys.exit('Incomplete or damaged history')
    git('clone','-q',str(bundle),str(target))
    git('-C',str(target),'remote','remove','origin')
    git('-C',str(target),'switch','-q','-C','source-v34')
    git('-C',str(target),'fsck','--full')
    print(git('-C',str(target),'rev-list','--count','HEAD'), 'commits at', git('-C',str(target),'rev-parse','HEAD'))
