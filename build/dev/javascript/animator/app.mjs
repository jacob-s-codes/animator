//# sourceMappingURL=app.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $dict from "../gleam_stdlib/gleam/dict.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import * as $game from "./game.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, drawings, selected_drawing, shape_slider, speed, code_open, game_started, game_dead, error) {
    super();
    this.source = source;
    this.drawings = drawings;
    this.selected_drawing = selected_drawing;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.code_open = code_open;
    this.game_started = game_started;
    this.game_dead = game_dead;
    this.error = error;
  }
}
export const Model$Model = (source, drawings, selected_drawing, shape_slider, speed, code_open, game_started, game_dead, error) =>
  new Model(source,
  drawings,
  selected_drawing,
  shape_slider,
  speed,
  code_open,
  game_started,
  game_dead,
  error);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$1 = (value) => value.drawings;
export const Model$Model$selected_drawing = (value) => value.selected_drawing;
export const Model$Model$2 = (value) => value.selected_drawing;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$5 = (value) => value.code_open;
export const Model$Model$game_started = (value) => value.game_started;
export const Model$Model$6 = (value) => value.game_started;
export const Model$Model$game_dead = (value) => value.game_dead;
export const Model$Model$7 = (value) => value.game_dead;
export const Model$Model$error = (value) => value.error;
export const Model$Model$8 = (value) => value.error;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class StartGame extends $CustomType {}
export const Msg$StartGame$const = new StartGame();
export const Msg$StartGame = () => Msg$StartGame$const;
export const Msg$isStartGame = (value) => value instanceof StartGame;

export class GameDead extends $CustomType {}
export const Msg$GameDead$const = new GameDead();
export const Msg$GameDead = () => Msg$GameDead$const;
export const Msg$isGameDead = (value) => value instanceof GameDead;

export class ResetGame extends $CustomType {}
export const Msg$ResetGame$const = new ResetGame();
export const Msg$ResetGame = () => Msg$ResetGame$const;
export const Msg$isResetGame = (value) => value instanceof ResetGame;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const selected_drawing_storage_key = "animator.selected_drawing";

const drawings_storage_key = "animator.drawings";

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function load_selected_drawing(drawings) {
  let $ = $data.storage_get(selected_drawing_storage_key);
  if ($ instanceof Ok) {
    let name = $[0];
    let $1 = $list.key_find(drawings, name);
    if ($1 instanceof Ok) {
      let source = $1[0];
      return [name, source];
    } else {
      let $2 = $list.first(drawings);
      let first;
      if ($2 instanceof Ok) {
        first = $2[0];
      } else {
        throw makeError(
          "let_assert",
          FILEPATH,
          "app",
          118,
          "load_selected_drawing",
          "Pattern match failed, no pattern matched the value.",
          {
            value: $2,
            start: 3447,
            end: 3490,
            pattern_start: 3458,
            pattern_end: 3467
          }
        )
      }
      return first;
    }
  } else {
    let $1 = $list.first(drawings);
    let first;
    if ($1 instanceof Ok) {
      first = $1[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "app",
        123,
        "load_selected_drawing",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $1,
          start: 3551,
          end: 3594,
          pattern_start: 3562,
          pattern_end: 3571
        }
      )
    }
    return first;
  }
}

function upsert_drawing(drawings, name, source) {
  if (drawings instanceof $Empty) {
    return listPrepend([name, source], $List$Empty$const);
  } else {
    let rest = drawings.tail;
    let existing_name = drawings.head[0];
    let existing_source = drawings.head[1];
    let $ = existing_name === name;
    if ($) {
      return listPrepend([name, source], rest);
    } else {
      return listPrepend(
        [existing_name, existing_source],
        upsert_drawing(rest, name, source),
      );
    }
  }
}

function load_drawings() {
  let $ = $data.storage_get(drawings_storage_key);
  if ($ instanceof Ok) {
    let saved = $[0];
    let $1 = $json.parse(saved, $decode.dict($decode.string, $decode.string));
    if ($1 instanceof Ok) {
      let saved_drawings = $1[0];
      let _pipe = $dict.to_list(saved_drawings);
      return $list.fold(
        _pipe,
        $examples.all,
        (drawings, saved_drawing) => {
          return upsert_drawing(drawings, saved_drawing[0], saved_drawing[1]);
        },
      );
    } else {
      return $examples.all;
    }
  } else {
    return $examples.all;
  }
}

export function init(_) {
  let drawings = load_drawings();
  let $ = load_selected_drawing(drawings);
  let selected_drawing = $[0];
  let source = $[1];
  return [
    new Model(
      source,
      drawings,
      selected_drawing,
      10,
      1.0,
      true,
      false,
      false,
      Option$None$const,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function save_library(drawings, selected_drawing) {
  let json_value = $json.object(
    $list.map(
      drawings,
      (drawing) => { return [drawing[0], $json.string(drawing[1])]; },
    ),
  );
  $data.storage_set(drawings_storage_key, $json.to_string(json_value));
  return $data.storage_set(selected_drawing_storage_key, selected_drawing);
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function set_speed(model, speed) {
  return [
    new Model(
      model.source,
      model.drawings,
      model.selected_drawing,
      model.shape_slider,
      speed,
      model.code_open,
      model.game_started,
      model.game_dead,
      model.error,
    ),
    $effect.from((_) => { return $render.set_speed(speed); }),
  ];
}

function animation_effect(paths, speed) {
  let rendered_paths = $list.map(
    paths,
    (path) => { return $render.render_path(path, "#e8d8b0"); },
  );
  return $effect.from(
    (_) => {
      $render.reset_clock();
      $render.set_speed(speed);
      return $render.set_drawing(rendered_paths);
    },
  );
}

function select_drawing(model, name, source) {
  return [
    new Model(
      source,
      model.drawings,
      name,
      model.shape_slider,
      model.speed,
      model.code_open,
      false,
      false,
      model.error,
    ),
    $effect.batch(
      listPrepend(
        $effect.from((_) => { return $game.stop(); }),
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(
            $effect.from(
              (dispatch) => {
                save_library(model.drawings, name);
                return dispatch(new SetCode(source));
              },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
}

function create_drawing(model) {
  let name = $data.prompt_drawing_name();
  let $ = name === "";
  if ($) {
    return [model, $effect.none()];
  } else {
    let $1 = $list.key_find(model.drawings, name);
    if ($1 instanceof Ok) {
      let source = $1[0];
      return select_drawing(model, name, source);
    } else {
      let drawings = upsert_drawing(model.drawings, name, default_code);
      let next_model = new Model(
        default_code,
        drawings,
        name,
        model.shape_slider,
        model.speed,
        model.code_open,
        false,
        false,
        model.error,
      );
      return [
        next_model,
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $game.stop(); }),
            listPrepend(
              $editor.mount(
                default_code,
                (var0) => { return new SetCode(var0); },
              ),
              listPrepend(
                $effect.from(
                  (dispatch) => {
                    save_library(drawings, name);
                    return dispatch(new SetCode(default_code));
                  },
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ];
    }
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let drawings = upsert_drawing(model.drawings, model.selected_drawing, text);
    let save_effect = $effect.from(
      (_) => { return save_library(drawings, model.selected_drawing); },
    );
    let $ = run_source(model.shape_slider, text);
    if ($ instanceof Ok) {
      let paths = $[0];
      return [
        new Model(
          text,
          drawings,
          model.selected_drawing,
          model.shape_slider,
          model.speed,
          model.code_open,
          model.game_started,
          model.game_dead,
          Option$None$const,
        ),
        $effect.batch(
          listPrepend(
            animation_effect(paths, model.speed),
            listPrepend(save_effect, $List$Empty$const),
          ),
        ),
      ];
    } else {
      let msg$1 = $[0];
      return [
        new Model(
          text,
          drawings,
          model.selected_drawing,
          model.shape_slider,
          model.speed,
          model.code_open,
          model.game_started,
          model.game_dead,
          new Some(msg$1),
        ),
        $effect.batch(
          listPrepend(
            animation_effect($List$Empty$const, model.speed),
            listPrepend(save_effect, $List$Empty$const),
          ),
        ),
      ];
    }
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    let $ = name === "";
    if ($) {
      return create_drawing(model);
    } else {
      let $1 = $list.key_find(model.drawings, name);
      if ($1 instanceof Ok) {
        let source = $1[0];
        return select_drawing(model, name, source);
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let shape_slider = $[0];
      let $1 = run_source(shape_slider, model.source);
      if ($1 instanceof Ok) {
        let paths = $1[0];
        return [
          new Model(
            model.source,
            model.drawings,
            model.selected_drawing,
            shape_slider,
            model.speed,
            model.code_open,
            model.game_started,
            model.game_dead,
            Option$None$const,
          ),
          animation_effect(paths, model.speed),
        ];
      } else {
        let msg$1 = $1[0];
        return [
          new Model(
            model.source,
            model.drawings,
            model.selected_drawing,
            shape_slider,
            model.speed,
            model.code_open,
            model.game_started,
            model.game_dead,
            new Some(msg$1),
          ),
          animation_effect($List$Empty$const, model.speed),
        ];
      }
    } else {
      return [
        new Model(
          model.source,
          model.drawings,
          model.selected_drawing,
          model.shape_slider,
          model.speed,
          model.code_open,
          model.game_started,
          model.game_dead,
          new Some("Shape slider value must be an integer"),
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = $float.parse(value);
    if ($ instanceof Ok) {
      let speed = $[0];
      return set_speed(model, speed);
    } else {
      let $1 = $int.parse(value);
      if ($1 instanceof Ok) {
        let speed = $1[0];
        return set_speed(model, $int.to_float(speed));
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof StartGame) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.selected_drawing,
        model.shape_slider,
        model.speed,
        model.code_open,
        true,
        false,
        model.error,
      ),
      $effect.from(
        (dispatch) => {
          return $game.start(() => { return dispatch(Msg$GameDead$const); });
        },
      ),
    ];
  } else if (msg instanceof GameDead) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.selected_drawing,
        model.shape_slider,
        model.speed,
        model.code_open,
        model.game_started,
        true,
        model.error,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ResetGame) {
    return [
      new Model(
        model.source,
        model.drawings,
        model.selected_drawing,
        model.shape_slider,
        model.speed,
        model.code_open,
        true,
        false,
        model.error,
      ),
      $effect.from(
        (dispatch) => {
          $game.reset();
          return $game.start(() => { return dispatch(Msg$GameDead$const); });
        },
      ),
    ];
  } else {
    return [
      new Model(
        model.source,
        model.drawings,
        model.selected_drawing,
        model.shape_slider,
        model.speed,
        !model.code_open,
        model.game_started,
        model.game_dead,
        model.error,
      ),
      $effect.none(),
    ];
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("playback-controls"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("slider-control"), $List$Empty$const),
        listPrepend(
          $html.span(
            $List$Empty$const,
            listPrepend($html.text("Shape"), $List$Empty$const),
          ),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.type_("range"),
                listPrepend(
                  $attr.attribute("min", "0"),
                  listPrepend(
                    $attr.attribute("max", "100"),
                    listPrepend(
                      $attr.attribute("step", "1"),
                      listPrepend(
                        $attr.value($int.to_string(model.shape_slider)),
                        listPrepend(
                          $attr.attribute("data-test-id", "shape-slider"),
                          listPrepend(
                            $attr.attribute("aria-label", "Shape slider"),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetShapeSlider(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("slider-control"), $List$Empty$const),
          listPrepend(
            $html.span(
              $List$Empty$const,
              listPrepend($html.text("Speed"), $List$Empty$const),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("min", "-5"),
                    listPrepend(
                      $attr.attribute("max", "5"),
                      listPrepend(
                        $attr.attribute("step", "0.1"),
                        listPrepend(
                          $attr.value($float.to_string(model.speed)),
                          listPrepend(
                            $attr.attribute("data-test-id", "speed-slider"),
                            listPrepend(
                              $attr.attribute("aria-label", "Animation speed"),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_game_controls(model) {
  let $ = model.game_started;
  if ($) {
    let $1 = model.game_dead;
    if ($1) {
      return $html.button(
        listPrepend(
          $attr.class$("game-button"),
          listPrepend(
            $attr.attribute("data-test-id", "reset-game"),
            listPrepend($event.on_click(Msg$ResetGame$const), $List$Empty$const),
          ),
        ),
        listPrepend($html.text("Reset"), $List$Empty$const),
      );
    } else {
      return $element.none();
    }
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("game-button"),
        listPrepend(
          $attr.attribute("data-test-id", "play-game"),
          listPrepend($event.on_click(Msg$StartGame$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("Play Game"), $List$Empty$const),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          view_game_controls(model),
          listPrepend(view_controls(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

function view_drawing_select(model) {
  return $html.div(
    listPrepend($attr.class$("drawing-select"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.attribute("for", "drawing-select"), $List$Empty$const),
        listPrepend($html.text("Drawing"), $List$Empty$const),
      ),
      listPrepend(
        $html.select(
          listPrepend(
            $attr.id("drawing-select"),
            listPrepend(
              $attr.attribute("data-test-id", "drawing-select"),
              listPrepend(
                $attr.attribute("aria-label", "Select drawing"),
                listPrepend(
                  $event.on_change(
                    (var0) => { return new SelectDrawing(var0); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $list.append(
            $list.map(
              model.drawings,
              (drawing) => {
                return $html.option(
                  listPrepend(
                    $attr.value(drawing[0]),
                    listPrepend(
                      $attr.selected(drawing[0] === model.selected_drawing),
                      $List$Empty$const,
                    ),
                  ),
                  drawing[0],
                );
              },
            ),
            listPrepend(
              $html.option(
                listPrepend(
                  $attr.value(""),
                  listPrepend($attr.selected(false), $List$Empty$const),
                ),
                "New drawing...",
              ),
              $List$Empty$const,
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_error(error) {
  if (error instanceof Some) {
    let message = error[0];
    return $html.div(
      listPrepend(
        $attr.class$("error-notification"),
        listPrepend(
          $attr.attribute("role", "alert"),
          listPrepend(
            $attr.attribute("aria-live", "assertive"),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend($html.text(message), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      view_error(model.error),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("code-col"), $List$Empty$const),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("code-workspace"), $List$Empty$const),
              listPrepend(
                view_drawing_select(model),
                listPrepend(
                  $editor.view_panel(Msg$ToggleCode$const),
                  $List$Empty$const,
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
        listPrepend(view_anim(model), $List$Empty$const),
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      504,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15202,
        end: 15251,
        pattern_start: 15213,
        pattern_end: 15218
      }
    )
  }
  return undefined;
}
