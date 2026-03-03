import React from "react";
import ReactDOM from "react-dom/client";
import { ConfigProvider } from "antd";
import "antd/dist/reset.css";

import "./styles/app.css";
import { theme } from "./theme/theme";
import { Dashboard } from "./dashboard/Dashboard";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConfigProvider theme={theme}>
      <Dashboard />
    </ConfigProvider>
  </React.StrictMode>
);