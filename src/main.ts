import * as Phaser from 'phaser'
import { SCENE_KEYS } from './scenes/scene-keys'
import { PreloadScene } from './scenes/preload-scene'
import { GameScene } from './scenes/game-scene'

//  Find out more information about the Game Config at:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.WEBGL,
  pixelArt: true,
  roundPixels: true,
  scale: {
    parent: 'game-container',
    width: 768,
    height: 400,
    // zoom: 1.27,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    mode: Phaser.Scale.HEIGHT_CONTROLS_WIDTH,
  },
  parent: 'game-container',
  backgroundColor: '#000000',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0, x: 0 },
      debug: false,
    },
  },
}

const StartGame = () => {
  const game = new Phaser.Game({ ...gameConfig })
  game.scene.add(SCENE_KEYS.PRELOAD_SCENE, PreloadScene)
  game.scene.add(SCENE_KEYS.GAME_SCENE, GameScene)
  game.scene.start(SCENE_KEYS.PRELOAD_SCENE)
  return game
}

document.addEventListener('DOMContentLoaded', () => {
  StartGame()
})
