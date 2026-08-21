# Follow the codes to commit and Push your code to your Git hub repository

Steps to Push JavaScript Code to GitHub using terminal

1. Initialize Git in your project folder:
   git init         
   //This creates a local Git repository in your project directory.

2. Add your files to staging:
   git add .  
   //The . adds all files. You can also add specific files like git add index.js.    

3. Commit your changes:
   git commit -m "Initial commit with JavaScript code"
   // The -m flag lets you add a commit message describing the changes.

4. Connect to your GitHub repository:
   - Create a new repository on GitHub.
   - Copy the repository URL (HTTPS or SSH).
   - Link your local repo to GitHub:
     git remote add origin https://github.com/username/repository-name.git
   - My link: git remote add origin https://github.com/Vedmahato16/LearningPlayWright3X.git  

5. Push your code to GitHub:
   git push -u origin main
   (Replace 'main' with 'master' if your branch is named master)

After this, your JavaScript code will be live in your GitHub repository.



