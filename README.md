# Olive Season

<!-- Todo: UPDATE LATER -->
A browser 2D game about the olive harvest season made with Phaser 3

## Running the Local Server

After cloning the repo, run `npm install` from your project directory. Then, you can start the local development server by running `npm run dev`.

The local development server runs on `http://localhost:8080` by default.

Once the server is running you can edit any of the files in the `src` folder.


## Project Structure

We have provided a default project structure to get you started:

| Path                         | Description                                                |
|------------------------------|------------------------------------------------------------|
| `index.html`                 | A basic HTML page to contain the game.                     |
| `public/assets`              | Game sprites, audio, etc. Served directly at runtime.      |
| `public/style.css`           | Global layout styles.                                      |
| `src/main.ts`                | Game entry point: configures and starts the game.          |
| `src/scenes`                 | Folder with all Phaser game scenes.                        | 



## Deploying to Production

After you run the `npm run build` command, the code will be built into a single bundle and saved to the `dist` folder, along with any other assets your project imported, or stored in the public assets folder.

In order to deploy your game, you will need to upload *all* of the contents of the `dist` folder to a public facing web server.

