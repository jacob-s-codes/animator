//// Browser FFI for the platformer game mode.

/// Start or restart the platformer and report when the player collides.
@external(javascript, "./canvas.mjs", "startGame")
pub fn start(on_death: fn() -> Nil) -> Nil

/// Reset the platformer to its starting state.
@external(javascript, "./canvas.mjs", "resetGame")
pub fn reset() -> Nil

/// Stop the platformer and return the canvas to the current drawing.
@external(javascript, "./canvas.mjs", "stopGame")
pub fn stop() -> Nil
