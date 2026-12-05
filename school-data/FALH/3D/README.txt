SKETCHUP MODEL VIEWER - WEBSITE FOLDER

Extract the ZIP first.

A) GITHUB PAGES
1. Create a new repository on github.com.
2. Using GitHub Desktop, put ALL files from this folder into the repository, then Commit and Push.
   (Website upload accepts only 100 files at a time, so GitHub Desktop is better.)
3. Repository > Settings > Pages > Deploy from a branch > main, / (root) > Save.
4. After a while you will get the link: https://USERNAME.github.io/REPOSITORY/
Note: a GitHub Pages site is public. Keep the site smaller than 1 GB.

B) FROM YOUR COMPUTER / LOCAL SERVER (Python required)
Windows: double-click "Start Server (Windows).bat".
Mac: open "Start Server (Mac).command".
Or in a terminal: python serve.py
Note: while the server is running, people on the same network can also view this folder.

C) ON A WEB SERVER
Copy the whole folder to the web root. No database or backend is needed.

Models will NOT load if you simply double-click index.html.

Link to a specific model: .../?model=FOLDERNAME
