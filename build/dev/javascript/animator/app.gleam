//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import examples
import game
import gleam/dict
import gleam/dynamic/decode
import gleam/float
import gleam/int
import gleam/json
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/result
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

const drawings_storage_key = "animator.drawings"

const selected_drawing_storage_key = "animator.selected_drawing"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Available named drawings and their source code.
    drawings: List(#(String, String)),
    // The currently selected drawing.
    selected_drawing: String,
    // The value passed to draw as shape_slider.
    shape_slider: Int,
    // The animation speed as a multiple of normal speed.
    speed: Float,
    // Whether the code editor is shown.
    code_open: Bool,
    // Whether the platformer has started.
    game_started: Bool,
    // Whether the player has collided with a spike.
    game_dead: Bool,
    error: Option(String),
  )
}

pub type Msg {
  SetCode(String)
  SelectDrawing(String)
  SetShapeSlider(String)
  SetSpeed(String)
  StartGame
  GameDead
  ResetGame

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let drawings = load_drawings()
  let #(selected_drawing, source) = load_selected_drawing(drawings)
  #(
    Model(
      source: source,
      drawings: drawings,
      selected_drawing: selected_drawing,
      shape_slider: 10,
      speed: 1.0,
      code_open: True,
      game_started: False,
      game_dead: False,
      error: None,
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

fn load_selected_drawing(
  drawings: List(#(String, String)),
) -> #(String, String) {
  case data.storage_get(selected_drawing_storage_key) {
    Ok(name) ->
      case list.key_find(drawings, name) {
        Ok(source) -> #(name, source)
        Error(Nil) -> {
          let assert Ok(first) = list.first(drawings)
          first
        }
      }
    Error(Nil) -> {
      let assert Ok(first) = list.first(drawings)
      first
    }
  }
}

fn load_drawings() -> List(#(String, String)) {
  case data.storage_get(drawings_storage_key) {
    Error(Nil) -> examples.all
    Ok(saved) ->
      case json.parse(saved, decode.dict(decode.string, decode.string)) {
        Ok(saved_drawings) ->
          dict.to_list(saved_drawings)
          |> list.fold(examples.all, fn(drawings, saved_drawing) {
            upsert_drawing(drawings, saved_drawing.0, saved_drawing.1)
          })
        Error(_) -> examples.all
      }
  }
}

fn save_library(
  drawings: List(#(String, String)),
  selected_drawing: String,
) -> Nil {
  let json_value =
    json.object(
      list.map(drawings, fn(drawing) { #(drawing.0, json.string(drawing.1)) }),
    )
  data.storage_set(drawings_storage_key, json.to_string(json_value))
  data.storage_set(selected_drawing_storage_key, selected_drawing)
}

fn upsert_drawing(
  drawings: List(#(String, String)),
  name: String,
  source: String,
) -> List(#(String, String)) {
  case drawings {
    [] -> [#(name, source)]
    [#(existing_name, existing_source), ..rest] ->
      case existing_name == name {
        True -> [#(name, source), ..rest]
        False -> [
          #(existing_name, existing_source),
          ..upsert_drawing(rest, name, source)
        ]
      }
  }
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    SetCode(text) -> {
      let drawings =
        upsert_drawing(model.drawings, model.selected_drawing, text)
      let save_effect =
        effect.from(fn(_dispatch) {
          save_library(drawings, model.selected_drawing)
        })
      case run_source(model.shape_slider, text) {
        // Parsed and evaluated: restart the animation with the returned paths.
        Ok(paths) -> #(
          Model(..model, error: None, source: text, drawings: drawings),
          effect.batch([animation_effect(paths, model.speed), save_effect]),
        )
        // Broken (parse or evaluation): clear the drawing and show the error.
        Error(msg) -> #(
          Model(..model, error: Some(msg), source: text, drawings: drawings),
          effect.batch([animation_effect([], model.speed), save_effect]),
        )
      }
    }

    SelectDrawing(name) ->
      case name == "" {
        True -> create_drawing(model)
        False ->
          case list.key_find(model.drawings, name) {
            Ok(source) -> select_drawing(model, name, source)
            Error(Nil) -> #(model, effect.none())
          }
      }

    SetShapeSlider(value) ->
      case int.parse(value) {
        Error(Nil) -> #(
          Model(..model, error: Some("Shape slider value must be an integer")),
          effect.none(),
        )
        Ok(shape_slider) ->
          case run_source(shape_slider, model.source) {
            Ok(paths) -> #(
              Model(..model, shape_slider: shape_slider, error: None),
              animation_effect(paths, model.speed),
            )
            Error(msg) -> #(
              Model(..model, shape_slider: shape_slider, error: Some(msg)),
              animation_effect([], model.speed),
            )
          }
      }

    SetSpeed(value) ->
      case float.parse(value) {
        Error(Nil) ->
          case int.parse(value) {
            Error(Nil) -> #(model, effect.none())
            Ok(speed) -> set_speed(model, int.to_float(speed))
          }
        Ok(speed) -> set_speed(model, speed)
      }

    StartGame -> #(
      Model(..model, game_started: True, game_dead: False),
      effect.from(fn(dispatch) { game.start(fn() { dispatch(GameDead) }) }),
    )

    GameDead -> #(Model(..model, game_dead: True), effect.none())

    ResetGame -> #(
      Model(..model, game_started: True, game_dead: False),
      effect.from(fn(dispatch) {
        game.reset()
        game.start(fn() { dispatch(GameDead) })
      }),
    )
  }
}

fn create_drawing(model: Model) -> #(Model, Effect(Msg)) {
  let name = data.prompt_drawing_name()
  case name == "" {
    True -> #(model, effect.none())
    False ->
      case list.key_find(model.drawings, name) {
        Ok(source) -> select_drawing(model, name, source)
        Error(Nil) -> {
          let drawings = upsert_drawing(model.drawings, name, default_code)
          let next_model =
            Model(
              ..model,
              drawings: drawings,
              selected_drawing: name,
              source: default_code,
              game_started: False,
              game_dead: False,
            )
          #(
            next_model,
            effect.batch([
              effect.from(fn(_dispatch) { game.stop() }),
              editor.mount(default_code, SetCode),
              effect.from(fn(dispatch) {
                save_library(drawings, name)
                dispatch(SetCode(default_code))
              }),
            ]),
          )
        }
      }
  }
}

fn select_drawing(
  model: Model,
  name: String,
  source: String,
) -> #(Model, Effect(Msg)) {
  #(
    Model(
      ..model,
      selected_drawing: name,
      source: source,
      game_started: False,
      game_dead: False,
    ),
    effect.batch([
      effect.from(fn(_dispatch) { game.stop() }),
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) {
        save_library(model.drawings, name)
        dispatch(SetCode(source))
      }),
    ]),
  )
}

fn set_speed(model: Model, speed: Float) -> #(Model, Effect(Msg)) {
  #(
    Model(..model, speed: speed),
    effect.from(fn(_dispatch) { render.set_speed(speed) }),
  )
}

fn animation_effect(paths: List(Path), speed: Float) -> Effect(Msg) {
  let rendered_paths =
    list.map(paths, fn(path) { render.render_path(path, "#e8d8b0") })
  effect.from(fn(_dispatch) {
    render.reset_clock()
    render.set_speed(speed)
    render.set_drawing(rendered_paths)
  })
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    view_error(model.error),
    html.div([attr.class("code-col")], [
      html.div([attr.class("code-workspace")], [
        view_drawing_select(model),
        editor.view_panel(ToggleCode),
      ]),
    ]),
    view_anim(model),
  ])
}

fn view_drawing_select(model: Model) -> Element(Msg) {
  html.div([attr.class("drawing-select")], [
    html.label([attr.attribute("for", "drawing-select")], [
      html.text("Drawing"),
    ]),
    html.select(
      [
        attr.id("drawing-select"),
        attr.attribute("data-test-id", "drawing-select"),
        attr.attribute("aria-label", "Select drawing"),
        event.on_change(SelectDrawing),
      ],
      list.append(
        list.map(model.drawings, fn(drawing) {
          html.option(
            [
              attr.value(drawing.0),
              attr.selected(drawing.0 == model.selected_drawing),
            ],
            drawing.0,
          )
        }),
        [html.option([attr.value(""), attr.selected(False)], "New drawing...")],
      ),
    ),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    html.canvas([
      attr.id("animation-canvas"),
      attr.class("canvas"),
    ]),
    view_game_controls(model),
    view_controls(model),
  ])
}

fn view_game_controls(model: Model) -> Element(Msg) {
  case model.game_started {
    False ->
      html.button(
        [
          attr.class("game-button"),
          attr.attribute("data-test-id", "play-game"),
          event.on_click(StartGame),
        ],
        [html.text("Play Game")],
      )
    True ->
      case model.game_dead {
        True ->
          html.button(
            [
              attr.class("game-button"),
              attr.attribute("data-test-id", "reset-game"),
              event.on_click(ResetGame),
            ],
            [html.text("Reset")],
          )
        False -> element.none()
      }
  }
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("playback-controls")], [
    html.label([attr.class("slider-control")], [
      html.span([], [html.text("Shape")]),
      html.input([
        attr.type_("range"),
        attr.attribute("min", "0"),
        attr.attribute("max", "100"),
        attr.attribute("step", "1"),
        attr.value(int.to_string(model.shape_slider)),
        attr.attribute("data-test-id", "shape-slider"),
        attr.attribute("aria-label", "Shape slider"),
        event.on_input(SetShapeSlider),
      ]),
    ]),
    html.label([attr.class("slider-control")], [
      html.span([], [html.text("Speed")]),
      html.input([
        attr.type_("range"),
        attr.attribute("min", "-5"),
        attr.attribute("max", "5"),
        attr.attribute("step", "0.1"),
        attr.value(float.to_string(model.speed)),
        attr.attribute("data-test-id", "speed-slider"),
        attr.attribute("aria-label", "Animation speed"),
        event.on_input(SetSpeed),
      ]),
    ]),
  ])
}

fn view_error(error: Option(String)) -> Element(Msg) {
  case error {
    None -> element.none()
    Some(message) ->
      html.div(
        [
          attr.class("error-notification"),
          attr.attribute("role", "alert"),
          attr.attribute("aria-live", "assertive"),
        ],
        [html.text(message)],
      )
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
