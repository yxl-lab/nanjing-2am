#!/usr/bin/env python3
"""Fetch an integrity-checked V3 release from GitHub using the standard library."""
from __future__ import annotations
import argparse, hashlib, json, os, shutil, stat, sys, tempfile, time
from pathlib import Path, PurePosixPath
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://github.com/yxl-lab/nanjing-2am/releases/download/v3.0.0/"
BUFFER = 1024 * 1024


def digest(path):
    result = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(BUFFER), b""):
            result.update(chunk)
    return result.hexdigest()


def fetch(folder, name, spec):
    out = folder / name
    if out.is_symlink():
        raise RuntimeError(f"拒绝写入符号链接 {out}")
    if out.exists():
        if out.stat().st_size == spec["bytes"] and digest(out) == spec["sha256"]:
            print("已校验", name)
            return out
        raise FileExistsError(f"发现不同内容的同名文件，请保留它并改用其他目录 {out}")
    for attempt in range(3):
        tmp = None
        try:
            request = Request(BASE + name, headers={"User-Agent": "nanjing-2am-v3"})
            with urlopen(request, timeout=120) as response, tempfile.NamedTemporaryFile(
                dir=folder, delete=False
            ) as dest:
                tmp = Path(dest.name)
                downloaded = 0
                while chunk := response.read(BUFFER):
                    downloaded += len(chunk)
                    if downloaded > spec["bytes"]:
                        raise ValueError("响应超出清单长度")
                    dest.write(chunk)
                    print(f"\r{name}  {downloaded / spec['bytes']:.1%}", end="", flush=True)
            if tmp.stat().st_size != spec["bytes"] or digest(tmp) != spec["sha256"]:
                raise ValueError(f"{name} 校验未通过")
            print("  SHA-256 OK")
            tmp.rename(out)
            return out
        except (OSError, ValueError) as error:
            if attempt == 2:
                raise
            print("\n重试", error)
            time.sleep(3 * (attempt + 1))
        finally:
            if tmp and tmp.exists():
                tmp.unlink()


def extract(path, folder):
    from zipfile import ZipFile
    with ZipFile(path) as archive:
        for entry in archive.infolist():
            rel = PurePosixPath(entry.filename)
            if (rel.is_absolute() or ".." in rel.parts or "\\" in str(rel)
                    or ":" in str(rel) or stat.S_ISLNK(entry.external_attr >> 16)):
                raise ValueError(entry.filename)
            target = folder.joinpath(*rel.parts)
            if folder not in target.resolve().parents:
                raise ValueError(entry.filename)
            if entry.is_dir():
                target.mkdir(parents=True, exist_ok=True)
                continue
            target.parent.mkdir(parents=True, exist_ok=True)
            if target.exists():
                with archive.open(entry) as src, target.open("rb") as old:
                    while True:
                        chunk = src.read(BUFFER)
                        if chunk != old.read(BUFFER):
                            raise FileExistsError(f"已保留原有文件 {target}，请换用空目录")
                        if not chunk:
                            break
                continue
            tmp = None
            try:
                with archive.open(entry) as src, tempfile.NamedTemporaryFile(
                    dir=target.parent, delete=False
                ) as dst:
                    tmp = Path(dst.name)
                    shutil.copyfileobj(src, dst, BUFFER)
                tmp.rename(target)
            finally:
                if tmp and tmp.exists():
                    tmp.unlink()


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--out", type=Path, default=Path("Nanjing-2am-V3"))
    p.add_argument("--part", choices=["film", "scenes", "all"], default="all")
    p.add_argument("--list", action="store_true", help="只显示下载清单")
    args = p.parse_args()
    data = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
    parts = {
        "film": ["nanjing-2am-v3.mp4"],
        "scenes": ["blender-projects.zip", "audio-and-art.zip"],
        "all": list(data),
    }
    folder = args.out.resolve()
    for name in parts[args.part]:
        if not name.isascii() or Path(name).name != name or "/" in name or "\\" in name:
            raise ValueError(name)
        if args.list:
            print(f"{name:24} {data[name]['bytes'] / 2**20:7.1f} MiB")
            continue
        folder.mkdir(parents=True, exist_ok=True)
        if name.endswith(".zip"):
            with tempfile.TemporaryDirectory(dir=folder) as temp:
                archive = fetch(Path(temp), name, data[name])
                extract(archive, folder)
        else:
            fetch(folder, name, data[name])
    if not args.list:
        print("完成", folder)


if __name__ == "__main__":
    main()
