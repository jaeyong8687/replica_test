import { useState } from "react"
import {
  Button,
  Card,
  CardPreview,
  Field,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  SearchBox,
  Select,
  ToggleButton,
} from "@fluentui/react-components"

import destinations from "@data/seeds/big-sur.json"

import type { HomePageProps } from "./types"
import styles from "./styles.module.css"

type IconName = "search" | "heart" | "filter" | "menu" | "profile" | "pin"

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, string> = {
    search: "M20 20l-4.3-4.3M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
    heart:
      "M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z",
    filter: "M4 7h16M4 17h16M8 4v6M16 14v6",
    menu: "M4 6h16M4 12h16M4 18h16",
    profile: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20a7 7 0 0 1 14 0",
    pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-7 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}

export function HomePage({ aboutLink }: HomePageProps) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [favorites, setFavorites] = useState<string[]>([])
  const [showFavorites, setShowFavorites] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const results = destinations.filter((item) => {
    const matchesText = `${item.name} ${item.location}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
    return (
      matchesText &&
      (category === "All" || item.category === category) &&
      (!showFavorites || favorites.includes(item.id))
    )
  })

  function toggleFavorite(id: string) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div className={styles.brand}>
            <span className={styles.brandMark}>B</span>
            <span>
              BIG SUR
              <br />
              <small>FIELD GUIDE</small>
            </span>
          </div>
          <Menu>
            <MenuTrigger disableButtonEnhancement>
              <Button appearance="subtle" icon={<Icon name="menu" />} aria-label="Open menu" />
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                <MenuItem disabled>Demo profile</MenuItem>
                <MenuItem disabled>Offline prototype</MenuItem>
              </MenuList>
            </MenuPopover>
          </Menu>
        </header>

        <section className={styles.intro}>
          <div className={styles.greeting}>
            <span className={styles.avatar}>
              <Icon name="profile" />
            </span>{" "}
            A LITTLE COASTAL INSPIRATION
          </div>
          <h1>
            Find your next <em>view.</em>
          </h1>
          <p>Discover a little more of Big Sur.</p>
        </section>

        <section className={styles.searchSection} aria-label="Search destinations">
          <Field label="Search destinations">
            <SearchBox
              value={query}
              onChange={(_, data) => setQuery(data.value)}
              placeholder="Search places in Big Sur"
              size="large"
            />
          </Field>
          {showFilters && (
            <Field label="Filter by place type" className={styles.filterField}>
              <Select value={category} onChange={(_, data) => setCategory(data.value)}>
                <option>All</option>
                <option>Coast</option>
                <option>Landmark</option>
              </Select>
            </Field>
          )}
        </section>

        <section aria-label="Destinations" className={styles.results}>
          <div className={styles.resultHeader}>
            <div>
              <h2>{showFavorites ? "Your favorites" : "Places to explore"}</h2>
              <p aria-live="polite">
                {results.length} {results.length === 1 ? "place" : "places"}{" "}
                {showFavorites ? "saved for this session" : "to discover"}
              </p>
            </div>
            <span className={styles.resultCount}>{String(results.length).padStart(2, "0")}</span>
          </div>
          {results.length === 0 && (
            <div className={styles.empty}>
              <h3>No places found</h3>
              <p>Try a different search or clear your filters.</p>
              <Button
                onClick={() => {
                  setQuery("")
                  setCategory("All")
                  setShowFavorites(false)
                }}
              >
                Show all places
              </Button>
            </div>
          )}
          {results.map((item) => (
            <Card key={item.id} className={styles.card}>
              <div className={styles.media}>
                <CardPreview className={styles.photo}>
                  <img src={item.image} alt="" />
                </CardPreview>
                <span className={styles.photoTag}>{item.category}</span>
                <ToggleButton
                  className={styles.favorite}
                  checked={favorites.includes(item.id)}
                  onClick={() => toggleFavorite(item.id)}
                  aria-label={`${favorites.includes(item.id) ? "Remove" : "Add"} ${item.name} ${favorites.includes(item.id) ? "from" : "to"} favorites`}
                  icon={<Icon name="heart" />}
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.location}>
                  <Icon name="pin" /> {item.location}
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className={styles.credit}>
                  Photo:{" "}
                  <a href={item.source} target="_blank" rel="noreferrer">
                    {item.credit}
                  </a>{" "}
                  ·{" "}
                  <a href={item.license} target="_blank" rel="noreferrer">
                    {item.licenseName}
                  </a>{" "}
                  · cropped for display
                </div>
              </div>
            </Card>
          ))}
          <footer className={styles.footer}>
            <p>Demo content · Favorites last only while this page is open.</p>
            {aboutLink}
          </footer>
        </section>

        <nav className={styles.bottomNav} aria-label="Explore">
          <Button
            appearance="subtle"
            className={!showFavorites ? styles.active : ""}
            onClick={() => {
              setShowFavorites(false)
              setShowFilters(false)
            }}
            icon={<Icon name="search" />}
          >
            Search
          </Button>
          <Button
            appearance="subtle"
            className={showFavorites ? styles.active : ""}
            onClick={() => {
              setShowFavorites(true)
              setShowFilters(false)
            }}
            icon={<Icon name="heart" />}
          >
            Favorites
          </Button>
          <Button
            appearance="subtle"
            className={showFilters ? styles.active : ""}
            onClick={() => setShowFilters((value) => !value)}
            aria-expanded={showFilters}
            icon={<Icon name="filter" />}
          >
            Filters
          </Button>
        </nav>
      </div>
    </main>
  )
}
