import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider } from "antd";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ConfigProvider theme={{ token: { colorPrimary: "#314533", borderRadius: 0, fontFamily: "IBM Plex Sans, sans-serif" }, components: { Button: { controlHeight: 44, fontWeight: 600 }, Card: { borderRadiusLG: 0 }, Drawer: { colorBgElevated: "#18251b", colorText: "#f1ebdd" }, } }}>
        <App />
      </ConfigProvider>
    </BrowserRouter>
  </StrictMode>,
)
