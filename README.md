# Jeremy Thomas — Product Management Portfolio

A minimal, responsive portfolio in olive, taupe, chestnut, and cream. It includes three expandable case studies, a left-column profile, and interactive plant and matcha shelves.

## Run locally

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C`. No build tools or package installation are required.

## Edit content

- `index.html` — profile, experience, project case studies, and personal section labels
- `script.js` — plant and matcha collections and their inline vector icons
- `styles.css` — layout, color palette, hover states, and responsive design

The plant and drink icons begin in grayscale. Hover, keyboard-focus, or tap them to reveal their labels and color. Update the plant and matcha lists in `script.js` to change the collections.

## GitHub

The source is in [jeremygethomas/product-management-portfolio](https://github.com/jeremygethomas/product-management-portfolio). Clone it to work from the GitHub history:

```bash
git clone https://github.com/jeremygethomas/product-management-portfolio.git
cd product-management-portfolio
python3 -m http.server 8000
```

The repository is private. Before making it public or enabling public hosting, confirm that employer details and metrics are approved for external sharing. Financial estimates in the case studies are labeled as estimates, not realized results.
