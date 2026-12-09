## Build and Preview Instructions

Node version: `node -v` v26.14.0

Npm version: `npm -v` 11.21.3

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Rebuild Checks for Parts 1 and 2

Shared layout: src/layouts/BasicLayout.astro

Collection source: src/pages/projectDetails/

Pages affected: src/pages/*.astro  
Ex: https://regal-lokum-4846c4.netlify.app/

Index: src/pages/projects.astro  
https://regal-lokum-4846c4.netlify.app/projects/

Detail page: src/layouts/ProjectLayout.astro  
https://regal-lokum-4846c4.netlify.app/projectdetails/ `name of new md file here` /  
Ex: https://regal-lokum-4846c4.netlify.app/projectdetails/project1/  
Look for 'Read More' on the projects page to find links to details pages.


## Portfolio Walkthrough

### Question 1 — Visitor Task and Design Decisions

This is my portfolio website. It is for prospective job recruiters, my friends, and family. A visitor comes to my site to learn about me and read about projects I’ve made.

Starting at the homepage, they may use the navigation bar at the top of the page to visit any of the other pages. On each page there is also a social media bar containing links to social media and contact info.

I created a Web Component to display a random Pokemon and put it on my About Me page. I put it here to help visitors get to know me by learning about one of my interests. 

The shared layouts are in the ‘layouts’ folder, components are in the ‘components’ folder, and unique page content is in the ‘pages’ folder.

Astro, the site generator, produces all the HTML and CSS files at build time. Necessary JavaScript files are also compiled but not run until loaded by the browser. When someone uses the Web Component, the browser runs the JavaScript.

### Question 2 — Testing and Failure Recovery

When the request succeeds, a Pokemon name and image is loaded, and the status message says ‘Status: Request Successful.’ When the internet is blocked, it says ‘Status: Request Failed. Check your internet condition and click to try again.’ When the internet is unblocked, it says ‘Status: Request Successful.’ With JavaScript disabled, it says ‘Enable JavaScript to load live data from this widget.’ All navigation works when JavaScript is disabled. The status message is updated in ‘pokemon-api.js’ in lines 106, 108, 138, and 141. The message for users without JavaScript is on line 25 of ‘about-me.astro’.

### Question 3 — Technical Explanation

C. Progressive Enhancement

The levels of front-end development are structure, content, presentation, and interaction. Progressive enhancement is the process of creating a website in that order, starting with basic technologies and upgrading with more advanced features, while ensuring that the website is fully usable at each level. Graceful degradation is the process of creating a website in the opposite order, starting from full interactivity then providing working fallbacks in case certain technologies aren’t available. Most of my site illustrates progressive enhancement, providing necessary information with HTML, visual improvements with CSS, and small interactive features with JavaScript. My web component demonstrates graceful degradation, providing a fallback message for users without JavaScript.

### Question 4 — Respond to a Changed Requirement

C. Visitors Have Trouble Finding the Right Entry.

If a visitor is having trouble looking through the collection index to find certain items, I could add a search bar or a filtration menu for items in the collection to give the user more ways to look. For a search bar, I would use a form with an HTTP post request to display the results in a page the user can navigate to. For a filtration menu, I would change the markdown files of my collection to include certain tags that the user can filter by, then edit my HTML with a form and post request so the user can access these options. The tradeoff of this change is that it makes interaction with the website more complicated for the user. I would test this change on my local machine first to make sure there are no immediate bugs, then send the published website to another person to test how intuitive the controls are and if there are any issues when the site is run from another person’s device.

### Question 5 — Evaluate an AI Code Review

![ChatGPT Screenshot 1](/HW6%20Screenshots/HW6%20SS1.png)
![ChatGPT Screenshot 2](/HW6%20Screenshots/HW6%20SS2.png)
![ChatGPT Screenshot 3](/HW6%20Screenshots/HW6%20SS3.png)
![ChatGPT Screenshot 4](/HW6%20Screenshots/HW6%20SS4.png)
![ChatGPT Screenshot 5](/HW6%20Screenshots/HW6%20SS5.png)
![ChatGPT Screenshot 6](/HW6%20Screenshots/HW6%20SS6.png)

The AI first recommended adding line breaks to my script import line. I could be wrong, but I believe the change suggested by the AI makes no functional difference and is pointless outside of organization. The second recommendation is to split my ‘globals.js’ file into separate files for each function to make the functionality clearer. This reasoning is supported by my code, since it is unclear in my code what globals.js does.

I originally named the file ‘globals’ because I planned for it to contain JavaScript functionality that would be needed on every page of my portfolio, such as the Theme Toggle button. Keeping all global functionality in one file would make it easier to import this on every page with regular HTML. However, Astro already handles the functionality of writing this import line on every page, so it’s easy enough to split this file into other files. My globals file still only contains code for the theme toggle button, so I would revise the suggestion to just rename the javascript file to ‘page-theme.js.’ After changing the file name, I would need to change the import statement, then test each page to make sure the Theme Toggle button still works.

## Extra Credit

https://regal-lokum-4846c4.netlify.app/projects/

The the submit handler is lines 40-81 of src/scripts/SearchBar.js. The fetch request is lines 46-52. The method is line 47, the headers is line 48-50, and the body is line 51. The result is updated by lines 71-76 if successful. The status message is updated on lines 43, 70, and 79. If I removed preventDefault(), the page would refresh with every submit.