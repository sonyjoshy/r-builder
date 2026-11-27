# Resume-Builder

- Build a project using vite+react
  npm create vite@latest resume-builder -- --template react
- install packages for styling
  -> install material ui
  -> google fonts
  -> bootstrap cdn link
  -> react icons
- create project structure using components
  -> categories components into pages and component
- install react router dom library to enable routing
  -> wrap app.jsx usig browserRouter in main.jsx
  -> define routing paths in app.jsx using route and routes
- component designing
- collect resume details from userinputs using state(onchange) and stored as an object in parent component
- display resume in preview component using state lifting because react only support unidirectional data flow
- send resume details to json server using axios
- create an instance using axios interceptors connect with base-url
- create request response cycle
- create apiservice file for configure axios configuration
- make api call for multiple request using httpMethod (GET,POST,PT,DELETE)
- make changes in resume after displaying using resumeId and PUT methos
- download resume and post resume image on cloud using cloudinary
- generate pdf using jsPdf library and make screenshot of resume element using html2canvas
- delete resumes using DELETE method
- create search options using useMemo hook
- add pagination
- implement chart using chart-js-2 chart-js library to display count of resumes
- finally deployed json server using render& react app using vercel
- add vercel.json file before deploying react app to vercel

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
