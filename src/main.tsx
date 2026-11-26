import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { FluentProvider, webLightTheme } from "@fluentui/react-components"
import { RouterProvider } from "@tanstack/react-router"

import { router } from "@app/router"

const container = document.getElementById("root")

if (!container) {
  throw new Error("Expected a #root element.")
}

createRoot(container).render(
  <StrictMode>
    <FluentProvider theme={webLightTheme}>
      <RouterProvider router={router} />
    </FluentProvider>
  </StrictMode>,
)
