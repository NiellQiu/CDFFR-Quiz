# CDFFR Exam Prep Website

A fully static revision website for the Certified Digital Forensics First Responder certification. It includes:

- Audited Paper 1 notes for Topics 1-9
- 140 unique MCQs
- Two fixed 70-question practice sets
- Candidate-shared questions with accuracy warnings where needed
- Weak-topic tracking and local progress
- Complete Paper 2 Set 03 practical guide
- Persistent Paper 2 checklist
- Mobile-friendly and keyboard-accessible interface

## Preview locally

Modern browsers may block JavaScript modules when `index.html` is opened directly from the file system. Run a simple local server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Node.js is only needed to run validation tests; it is not needed for GitHub Pages.

## Run the validation tests

```bash
npm test
```

## Upload to GitHub Pages

1. Create a new GitHub repository.
2. Upload **all files and folders from this project folder** to the repository root.
3. Commit the files to the `main` branch.
4. Open the repository **Settings**.
5. Select **Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select the `main` branch and `/ (root)` folder.
8. Save and wait for GitHub to provide the public URL.

All paths are relative, so the site works from a repository subdirectory.

## Accuracy and disclaimer

The original uploaded CDFFR slides are the primary source. Candidate-shared questions and the Paper 2 photograph are labelled unofficial practice material. Questions with ambiguous, malformed or technically questionable supplied keys show both the course/expected answer and a technical accuracy note.

The two 70-question sets are curated practice sets. They are not claimed to be the official examination papers.
