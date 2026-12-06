import pandas as pd

# Load the five Lichess dataset files
a = pd.read_csv("data/raw/a.tsv", sep="\t")
b = pd.read_csv("data/raw/b.tsv", sep="\t")
c = pd.read_csv("data/raw/c.tsv", sep="\t")
d = pd.read_csv("data/raw/d.tsv", sep="\t")
e = pd.read_csv("data/raw/e.tsv", sep="\t")

# Combine all five datasets into one DataFrame
openings = pd.concat([a, b, c, d, e], ignore_index=True)

# Add a unique ID to each opening
openings["id"] = openings.index + 1

# Convert the DataFrame into a JSON file
openings.to_json(
    "public/data/openings.json",
    orient="records",
    indent=4,
    force_ascii=False
)

# Display the dataset information
print(openings.head())
print("Total openings:", len(openings))