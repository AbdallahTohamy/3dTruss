# Space Truss Solver

A browser-based tool for analysing statically indeterminate space trusses. You enter the joints, supports, loads and members, and it solves the structure with the direct stiffness method, shows it in 3D and exports the model to SAP2000.

**Live demo:** https://space-truss-analyzer.onrender.com

![3D preview of a truss in the solver](docs/preview.png)

## What it does

- Solves 3D trusses with the direct stiffness method (finite element analysis)
- Hinged or free joints, with point loads in X, Y and Z
- Calculates the internal force in every member
- Interactive 3D view of the joints, members, supports and loads (Three.js)
- Exports the model to SAP2000 so it can be checked or taken further there

## Tech

JavaScript, Three.js, Bootstrap, HTML and CSS. Everything runs in the browser, with no backend.

## Run it locally

It's a static site, so there is no build step. Serve the folder with any local server (opening `index.html` directly can block the ES module imports):

```bash
git clone https://github.com/AbdallahTohamy/3dTruss.git
cd 3dTruss
npx serve .
```

## Author

Built by Abdallah El Tohamy (Cairo University, Faculty of Engineering).
Portfolio: https://portfolio-ivory-nine-82.vercel.app
