import ReactDOM from "react-dom/client";

import "@/assets/styles/main.scss";
import "@/assets/styles/tailwinds.css";

import AppRouter from "@/router";

ReactDOM.createRoot(document.getElementById("root")!).render(<AppRouter />);
