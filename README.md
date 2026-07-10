# pokédex

Let us face it, keeping track of hundreds of magical creatures that can freeze you, burn you, or fall asleep mid-fight is a logistic nightmare. You cannot expect a busy trainer to memorize every single type weakness, base stat, or evolution line. That is why we built this: a sleek, high-tech digital hub for your pocket monsters so you do not look clueless during your next gym battle.

![Pokédex Banner](media/hero_banner.png)

## What is a pokédex?

A pokédex (and yes, that accented "é" is very important) is the ultimate digital catalog for a Pokémon trainer. It registers, identifies, and exposes detailed biological and combat info for every species you encounter. Think of it as a fancy Wikipedia, but it helps you survive in the wild.

You can inspect the live app here: [(https://your-pokedex-site.netlify.app](https://your-pokedex-site.netlify.app)

---

## System Architecture

The following flow chart shows how data travels through the application:

```mermaid
flowchart TD
    User([Trainer / User]) <--> React[React Views: Pages & Components]
    React <--> Dispatch[Redux Actions / Thunks]
    React <--> Store[(Redux Store)]
    Dispatch <--> PokeAPI[PokeAPI: Fetch Stats & Moves]
    Dispatch <--> Firebase[Firebase: Auth & Firestore]
    Firebase <--> DB[(Firestore Database)]
```

Here is how the codebase is organized:

```mermaid
flowchart LR
    Root[pokedex root] --> Public[public: assets, index.html, icons]
    Root --> Media[media: screenshots & webp animations]
    Root --> Src[src]
    Src --> AppDir[app: redux store, slices, thunks]
    Src --> Components[components: login, grid, loaders]
    Src --> Pages[pages: search, list, compare, detail]
    Src --> Sections[sections: navbar, footer]
    Src --> Scss[scss: styling sheets]
```

---

## The Tech Stack

This project is built using modern front-end technologies:

* **React (v18)**: The user interface engine. It manages components like cards and details tabs.
* **Redux Toolkit**: The single source of truth. It manages search terms, comparing lists, and auth states.
* **TypeScript**: Adds types to prevent spelling mistakes in API payloads.
* **Sass (SCSS)**: Styles the interface with custom animations and sleek dark layouts.
* **Firebase (Firestore & Auth)**: Saves your caught Pokémon list securely and logs you in using Google.
* **Axios**: Handles all network requests to PokeAPI.

### Libraries and Utilities
* `react-router-dom`: Handles page routing without page refreshes.
* `react-icons`: Displays custom icons throughout the UI.
* `react-toastify`: Fires notifications when you catch or release a Pokémon.

---

## Core Code Examples

### 1. Fetching Pokémon Data (Redux Async Thunk)
To fetch stats without clogging the UI, we use async thunks. Here is a simple example of how we fetch a list of Pokémon from the PokeAPI:

```typescript
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getInitialPokemonData = createAsyncThunk(
  "pokemon/initialData",
  async () => {
    const response = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=20");
    return response.data.results; // Returns array of name + url
  }
);
```

### 2. Saving to Firestore
When a logged-in user clicks to add a Pokémon to their list, we write directly to the database. The Firestore document saves the user email and the Pokémon ID:

```typescript
import { addDoc } from "firebase/firestore";
import { pokemonListRef } from "../../utils/firebaseConfig";

export const addPokemonToList = async (userEmail: string, pokemonId: number) => {
  try {
    await addDoc(pokemonListRef, {
      email: userEmail,
      pokemonId: pokemonId
    });
  } catch (error) {
    console.error("Failed to add to list:", error);
  }
};
```

Our Firestore collection is structured like this:

![Firestore Database](media/firestore_database.png)

---

## How to Get Started

Follow these steps to run the pokédex on your local system:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/pokedex.git
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   ```

3. **Set up your environment variables**:
   Create a `.env` file in the root directory and copy the contents from `.env.example`, adding your own Firebase keys:
   ```env
   REACT_APP_FIREBASE_API_KEY=your_key_here
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id_here
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
   REACT_APP_FIREBASE_APP_ID=your_app_id_here
   REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id_here
   ```

4. **Start the local development server**:
   ```bash
   npm start
   ```
   This opens the app on `http://localhost:3000`.

---
## Conclusion

Building **pokédex** was more than just creating a Pokémon-inspired application—it was an opportunity to dive deeper into modern frontend development using **React, Redux Toolkit, TypeScript, Firebase, and SCSS**. From state management and API integration to responsive UI design and smooth user interactions, every feature helped strengthen my understanding of building scalable web applications.

This project also reflects how much can be learned from studying great open-source work. A big thank you to the creators whose projects and tutorials inspired this journey.

##### Gotta catch 'em all!

---
## Credits & Inspiration

- Inspired by the excellent repository: **koolkishan/react-pokedex**  
  https://github.com/koolkishan/react-pokedex

- Original build walkthrough: **Creating a React Redux pokédex**  
  https://www.youtube.com/watch?v=qs2neNqLcmw&t=148s

While pokédex takes inspiration from these resources, the application has been redesigned and extended with my own implementation, styling, architecture, and features.



