import { createRoot } from "react-dom/client";
import "./styles/app.css";
import Workspace from "./layouts/Workspace";
createRoot(document.getElementById("root")!).render(<Workspace />);
