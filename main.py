from pathlib import Path


def main(entry: Path = Path("/output/entry.txt")) -> None:
    entry.parent.mkdir(parents=True, exist_ok=True)
    entry.write_text(
        "At 3 a.m. by the crib, I bit Dad's eyelid. Mom still had to wake him.",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
