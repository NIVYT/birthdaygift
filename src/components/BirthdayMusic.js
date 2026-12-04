import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { addPropertyControls, ControlType } from "framer";

/** @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto */
export default function BirthdayMusic({
  style,
  player,
  playerWidth = 420,
  playerHeight = 140,
}) {
  const root = React.useRef(null);
  const [scale, setScale] = React.useState(1);

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const update = () =>
      setScale(Math.min(1, el.getBoundingClientRect().width / playerWidth));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [playerWidth]);

  return /*#__PURE__*/ _jsx("div", {
    ref: root,
    style: {
      width: "100%",
      fontFamily: "DM Sans,sans-serif",
      ...style,
      position: "relative",
      height: playerHeight * scale,
    },
    children: /*#__PURE__*/ _jsx("div", {
      style: {
        position: "absolute",
        left: "50%",
        top: 0,
        width: playerWidth,
        height: playerHeight,
        transform: `translateX(-50%) scale(${scale})`,
        transformOrigin: "top center",
      },
      children: React.Children.map(player, (child) =>
        /*#__PURE__*/ React.isValidElement(child)
          ? /*#__PURE__*/ React.cloneElement(child, {
              style: {
                ...(child.props.style || {}),
                width: playerWidth,
                height: playerHeight,
              },
            })
          : child
      ),
    }),
  });
}

addPropertyControls(BirthdayMusic, {
  player: { type: ControlType.ComponentInstance, title: "MusicPill" },
  videoId: {
    type: ControlType.String,
    title: "Legacy YouTube ID",
    hidden: () => true,
  },
  title: {
    type: ControlType.String,
    title: "Legacy song",
    hidden: () => true,
  },
  artist: {
    type: ControlType.String,
    title: "Legacy artist",
    hidden: () => true,
  },
  playerWidth: {
    type: ControlType.Number,
    title: "Player width",
    defaultValue: 420,
    min: 180,
    max: 900,
    step: 10,
  },
  playerHeight: {
    type: ControlType.Number,
    title: "Player height",
    defaultValue: 140,
    min: 60,
    max: 300,
    step: 5,
  },
});

export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "BirthdayMusic",
      slots: [],
      annotations: {
        framerSupportedLayoutWidth: "any",
        framerSupportedLayoutHeight: "",
        framerContractVersion: "1",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
