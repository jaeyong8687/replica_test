import "@testing-library/jest-dom/vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { HomePage } from "./index"

describe("Big Sur discovery", () => {
  afterEach(cleanup)

  it("filters results by search and recovers from no matches", () => {
    render(<HomePage aboutLink={<a href="/about">About</a>} />)
    const search = screen.getByRole("searchbox", { name: "Search destinations" })
    fireEvent.change(search, { target: { value: "bixby" } })
    expect(screen.getByRole("heading", { name: "Bixby Creek Bridge" })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "McWay Falls" })).not.toBeInTheDocument()
    fireEvent.change(search, { target: { value: "no match" } })
    expect(screen.getByRole("heading", { name: "No places found" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Show all places" }))
    expect(screen.getByRole("heading", { name: "McWay Falls" })).toBeInTheDocument()
  })

  it("shows session favorites and filters place types", () => {
    render(<HomePage aboutLink={<a href="/about">About</a>} />)
    fireEvent.click(screen.getByRole("button", { name: "Add McWay Falls to favorites" }))
    fireEvent.click(screen.getByRole("button", { name: "Favorites" }))
    expect(screen.getByRole("heading", { name: "McWay Falls" })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "Bixby Creek Bridge" })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Search" }))
    fireEvent.click(screen.getByRole("button", { name: "Filters" }))
    fireEvent.change(screen.getByRole("combobox", { name: "Filter by place type" }), {
      target: { value: "Landmark" },
    })
    expect(screen.getByRole("heading", { name: "Bixby Creek Bridge" })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "McWay Falls" })).not.toBeInTheDocument()
  })
})
