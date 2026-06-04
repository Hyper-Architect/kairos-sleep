import { r as reactExports, j as jsxRuntimeExports, R as React, c as cn } from "./index-Der4EY3x.js";
import { L as Layout, m as motion, j as Sunrise, l as Activity } from "./Layout-DXzySzPE.js";
import { a as useControllableState, P as Primitive, c as composeEventHandlers, b as createContextScope, u as useLayoutEffect2 } from "./index-Crcqalnt.js";
import { c as createCollection, u as useDirection, W as Waves } from "./index-t805A1Ce.js";
import { u as useComposedRefs } from "./index-DJEqjuX9.js";
import { u as useId, P as Presence, S as Shield } from "./index-rEj97OLw.js";
import { C as ChevronDown } from "./chevron-down-CISpfct4.js";
import { Z as Zap, B as Brain, D as Database } from "./zap-Ceg-A_qg.js";
var COLLAPSIBLE_NAME = "Collapsible";
var [createCollapsibleContext, createCollapsibleScope] = createContextScope(COLLAPSIBLE_NAME);
var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
var Collapsible = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCollapsible,
      open: openProp,
      defaultOpen,
      disabled,
      onOpenChange,
      ...collapsibleProps
    } = props;
    const [open, setOpen] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: onOpenChange,
      caller: COLLAPSIBLE_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CollapsibleProvider,
      {
        scope: __scopeCollapsible,
        disabled,
        contentId: useId(),
        open,
        onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            "data-state": getState$1(open),
            "data-disabled": disabled ? "" : void 0,
            ...collapsibleProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Collapsible.displayName = COLLAPSIBLE_NAME;
var TRIGGER_NAME$1 = "CollapsibleTrigger";
var CollapsibleTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCollapsible, ...triggerProps } = props;
    const context = useCollapsibleContext(TRIGGER_NAME$1, __scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        "aria-controls": context.contentId,
        "aria-expanded": context.open || false,
        "data-state": getState$1(context.open),
        "data-disabled": context.disabled ? "" : void 0,
        disabled: context.disabled,
        ...triggerProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
  }
);
CollapsibleTrigger.displayName = TRIGGER_NAME$1;
var CONTENT_NAME$1 = "CollapsibleContent";
var CollapsibleContent = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { forceMount, ...contentProps } = props;
    const context = useCollapsibleContext(CONTENT_NAME$1, props.__scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
  }
);
CollapsibleContent.displayName = CONTENT_NAME$1;
var CollapsibleContentImpl = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeCollapsible, present, children, ...contentProps } = props;
  const context = useCollapsibleContext(CONTENT_NAME$1, __scopeCollapsible);
  const [isPresent, setIsPresent] = reactExports.useState(present);
  const ref = reactExports.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const heightRef = reactExports.useRef(0);
  const height = heightRef.current;
  const widthRef = reactExports.useRef(0);
  const width = widthRef.current;
  const isOpen = context.open || isPresent;
  const isMountAnimationPreventedRef = reactExports.useRef(isOpen);
  const originalStylesRef = reactExports.useRef(void 0);
  reactExports.useEffect(() => {
    const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
    return () => cancelAnimationFrame(rAF);
  }, []);
  useLayoutEffect2(() => {
    const node = ref.current;
    if (node) {
      originalStylesRef.current = originalStylesRef.current || {
        transitionDuration: node.style.transitionDuration,
        animationName: node.style.animationName
      };
      node.style.transitionDuration = "0s";
      node.style.animationName = "none";
      const rect = node.getBoundingClientRect();
      heightRef.current = rect.height;
      widthRef.current = rect.width;
      if (!isMountAnimationPreventedRef.current) {
        node.style.transitionDuration = originalStylesRef.current.transitionDuration;
        node.style.animationName = originalStylesRef.current.animationName;
      }
      setIsPresent(present);
    }
  }, [context.open, present]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-state": getState$1(context.open),
      "data-disabled": context.disabled ? "" : void 0,
      id: context.contentId,
      hidden: !isOpen,
      ...contentProps,
      ref: composedRefs,
      style: {
        [`--radix-collapsible-content-height`]: height ? `${height}px` : void 0,
        [`--radix-collapsible-content-width`]: width ? `${width}px` : void 0,
        ...props.style
      },
      children: isOpen && children
    }
  );
});
function getState$1(open) {
  return open ? "open" : "closed";
}
var Root = Collapsible;
var Trigger = CollapsibleTrigger;
var Content = CollapsibleContent;
var ACCORDION_NAME = "Accordion";
var ACCORDION_KEYS = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"];
var [Collection, useCollection, createCollectionScope] = createCollection(ACCORDION_NAME);
var [createAccordionContext] = createContextScope(ACCORDION_NAME, [
  createCollectionScope,
  createCollapsibleScope
]);
var useCollapsibleScope = createCollapsibleScope();
var Accordion$1 = React.forwardRef(
  (props, forwardedRef) => {
    const { type, ...accordionProps } = props;
    const singleProps = accordionProps;
    const multipleProps = accordionProps;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Provider, { scope: props.__scopeAccordion, children: type === "multiple" ? /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImplMultiple, { ...multipleProps, ref: forwardedRef }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImplSingle, { ...singleProps, ref: forwardedRef }) });
  }
);
Accordion$1.displayName = ACCORDION_NAME;
var [AccordionValueProvider, useAccordionValueContext] = createAccordionContext(ACCORDION_NAME);
var [AccordionCollapsibleProvider, useAccordionCollapsibleContext] = createAccordionContext(
  ACCORDION_NAME,
  { collapsible: false }
);
var AccordionImplSingle = React.forwardRef(
  (props, forwardedRef) => {
    const {
      value: valueProp,
      defaultValue,
      onValueChange = () => {
      },
      collapsible = false,
      ...accordionSingleProps
    } = props;
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? "",
      onChange: onValueChange,
      caller: ACCORDION_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionValueProvider,
      {
        scope: props.__scopeAccordion,
        value: React.useMemo(() => value ? [value] : [], [value]),
        onItemOpen: setValue,
        onItemClose: React.useCallback(() => collapsible && setValue(""), [collapsible, setValue]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImpl, { ...accordionSingleProps, ref: forwardedRef }) })
      }
    );
  }
);
var AccordionImplMultiple = React.forwardRef((props, forwardedRef) => {
  const {
    value: valueProp,
    defaultValue,
    onValueChange = () => {
    },
    ...accordionMultipleProps
  } = props;
  const [value, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: defaultValue ?? [],
    onChange: onValueChange,
    caller: ACCORDION_NAME
  });
  const handleItemOpen = React.useCallback(
    (itemValue) => setValue((prevValue = []) => [...prevValue, itemValue]),
    [setValue]
  );
  const handleItemClose = React.useCallback(
    (itemValue) => setValue((prevValue = []) => prevValue.filter((value2) => value2 !== itemValue)),
    [setValue]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AccordionValueProvider,
    {
      scope: props.__scopeAccordion,
      value,
      onItemOpen: handleItemOpen,
      onItemClose: handleItemClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImpl, { ...accordionMultipleProps, ref: forwardedRef }) })
    }
  );
});
var [AccordionImplProvider, useAccordionContext] = createAccordionContext(ACCORDION_NAME);
var AccordionImpl = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, disabled, dir, orientation = "vertical", ...accordionProps } = props;
    const accordionRef = React.useRef(null);
    const composedRefs = useComposedRefs(accordionRef, forwardedRef);
    const getItems = useCollection(__scopeAccordion);
    const direction = useDirection(dir);
    const isDirectionLTR = direction === "ltr";
    const handleKeyDown = composeEventHandlers(props.onKeyDown, (event) => {
      var _a;
      if (!ACCORDION_KEYS.includes(event.key)) return;
      const target = event.target;
      const triggerCollection = getItems().filter((item) => {
        var _a2;
        return !((_a2 = item.ref.current) == null ? void 0 : _a2.disabled);
      });
      const triggerIndex = triggerCollection.findIndex((item) => item.ref.current === target);
      const triggerCount = triggerCollection.length;
      if (triggerIndex === -1) return;
      event.preventDefault();
      let nextIndex = triggerIndex;
      const homeIndex = 0;
      const endIndex = triggerCount - 1;
      const moveNext = () => {
        nextIndex = triggerIndex + 1;
        if (nextIndex > endIndex) {
          nextIndex = homeIndex;
        }
      };
      const movePrev = () => {
        nextIndex = triggerIndex - 1;
        if (nextIndex < homeIndex) {
          nextIndex = endIndex;
        }
      };
      switch (event.key) {
        case "Home":
          nextIndex = homeIndex;
          break;
        case "End":
          nextIndex = endIndex;
          break;
        case "ArrowRight":
          if (orientation === "horizontal") {
            if (isDirectionLTR) {
              moveNext();
            } else {
              movePrev();
            }
          }
          break;
        case "ArrowDown":
          if (orientation === "vertical") {
            moveNext();
          }
          break;
        case "ArrowLeft":
          if (orientation === "horizontal") {
            if (isDirectionLTR) {
              movePrev();
            } else {
              moveNext();
            }
          }
          break;
        case "ArrowUp":
          if (orientation === "vertical") {
            movePrev();
          }
          break;
      }
      const clampedIndex = nextIndex % triggerCount;
      (_a = triggerCollection[clampedIndex].ref.current) == null ? void 0 : _a.focus();
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionImplProvider,
      {
        scope: __scopeAccordion,
        disabled,
        direction: dir,
        orientation,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Slot, { scope: __scopeAccordion, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            ...accordionProps,
            "data-orientation": orientation,
            ref: composedRefs,
            onKeyDown: disabled ? void 0 : handleKeyDown
          }
        ) })
      }
    );
  }
);
var ITEM_NAME = "AccordionItem";
var [AccordionItemProvider, useAccordionItemContext] = createAccordionContext(ITEM_NAME);
var AccordionItem$1 = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, value, ...accordionItemProps } = props;
    const accordionContext = useAccordionContext(ITEM_NAME, __scopeAccordion);
    const valueContext = useAccordionValueContext(ITEM_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    const triggerId = useId();
    const open = value && valueContext.value.includes(value) || false;
    const disabled = accordionContext.disabled || props.disabled;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionItemProvider,
      {
        scope: __scopeAccordion,
        open,
        disabled,
        triggerId,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Root,
          {
            "data-orientation": accordionContext.orientation,
            "data-state": getState(open),
            ...collapsibleScope,
            ...accordionItemProps,
            ref: forwardedRef,
            disabled,
            open,
            onOpenChange: (open2) => {
              if (open2) {
                valueContext.onItemOpen(value);
              } else {
                valueContext.onItemClose(value);
              }
            }
          }
        )
      }
    );
  }
);
AccordionItem$1.displayName = ITEM_NAME;
var HEADER_NAME = "AccordionHeader";
var AccordionHeader = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...headerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(HEADER_NAME, __scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.h3,
      {
        "data-orientation": accordionContext.orientation,
        "data-state": getState(itemContext.open),
        "data-disabled": itemContext.disabled ? "" : void 0,
        ...headerProps,
        ref: forwardedRef
      }
    );
  }
);
AccordionHeader.displayName = HEADER_NAME;
var TRIGGER_NAME = "AccordionTrigger";
var AccordionTrigger$1 = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...triggerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(TRIGGER_NAME, __scopeAccordion);
    const collapsibleContext = useAccordionCollapsibleContext(TRIGGER_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.ItemSlot, { scope: __scopeAccordion, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Trigger,
      {
        "aria-disabled": itemContext.open && !collapsibleContext.collapsible || void 0,
        "data-orientation": accordionContext.orientation,
        id: itemContext.triggerId,
        ...collapsibleScope,
        ...triggerProps,
        ref: forwardedRef
      }
    ) });
  }
);
AccordionTrigger$1.displayName = TRIGGER_NAME;
var CONTENT_NAME = "AccordionContent";
var AccordionContent$1 = React.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...contentProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(CONTENT_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content,
      {
        role: "region",
        "aria-labelledby": itemContext.triggerId,
        "data-orientation": accordionContext.orientation,
        ...collapsibleScope,
        ...contentProps,
        ref: forwardedRef,
        style: {
          ["--radix-accordion-content-height"]: "var(--radix-collapsible-content-height)",
          ["--radix-accordion-content-width"]: "var(--radix-collapsible-content-width)",
          ...props.style
        }
      }
    );
  }
);
AccordionContent$1.displayName = CONTENT_NAME;
function getState(open) {
  return open ? "open" : "closed";
}
var Root2 = Accordion$1;
var Item = AccordionItem$1;
var Header = AccordionHeader;
var Trigger2 = AccordionTrigger$1;
var Content2 = AccordionContent$1;
function Accordion({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "accordion", ...props });
}
function AccordionItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item,
    {
      "data-slot": "accordion-item",
      className: cn("border-b last:border-b-0", className),
      ...props
    }
  );
}
function AccordionTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Header, { className: "flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Trigger2,
    {
      "data-slot": "accordion-trigger",
      className: cn(
        "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" })
      ]
    }
  ) });
}
function AccordionContent({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Content2,
    {
      "data-slot": "accordion-content",
      className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm",
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("pt-0 pb-4", className), children })
    }
  );
}
function Section({
  children,
  delay = 0,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.section,
    {
      initial: { opacity: 0, y: 28 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-60px" },
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
      className,
      children
    }
  );
}
function GlassCard({
  children,
  className = "",
  amber = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `glass-card shadow-glass-md p-6 ${amber ? "glow-amber" : "glow-indigo"} ${className}`,
      style: amber ? {
        background: "oklch(0.14 0.04 60 / 0.55)",
        borderColor: "oklch(0.72 0.18 70 / 0.25)"
      } : void 0,
      children
    }
  );
}
function SectionHeading({
  icon: Icon,
  label,
  sub,
  amber = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `p-2 rounded-xl ${amber ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, strokeWidth: 1.8 })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground leading-tight", children: label }),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5 leading-snug", children: sub })
    ] })
  ] });
}
const K = ({ children }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.72 0.18 280)" }, children });
const T = ({ children }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.65 0.18 170)" }, children });
const S = ({ children }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.72 0.18 70)" }, children });
const C = ({ children }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.50 0.04 260)" }, children });
const N = ({ children }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.70 0.12 200)" }, children });
const P = ({ children }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.78 0.12 260)" }, children });
function CodeBlock({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded-xl overflow-x-auto",
      style: {
        background: "oklch(0.10 0.06 260 / 0.7)",
        border: "1px solid oklch(0.30 0.10 260 / 0.3)",
        backdropFilter: "blur(12px)"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "font-mono text-xs leading-relaxed p-5 text-foreground/80 whitespace-pre", children })
    }
  );
}
function PipelineStep({
  num,
  title,
  detail,
  last = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 relative", children: [
    !last && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute left-[18px] top-9 w-px",
        style: {
          height: "calc(100% - 4px)",
          background: "oklch(0.45 0.12 260 / 0.3)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-mono font-semibold text-foreground z-10",
        style: {
          background: "oklch(0.25 0.12 260 / 0.7)",
          border: "1px solid oklch(0.45 0.14 260 / 0.5)",
          boxShadow: "0 0 12px oklch(0.45 0.12 260 / 0.3)"
        },
        children: num
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm leading-tight", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5 leading-relaxed", children: detail })
    ] })
  ] });
}
const PRD_FEATURES = [
  {
    name: "Core Audio Engine",
    status: "Live",
    desc: "Real-time binaural beat generation: Delta 1.5 Hz, Theta 6 Hz over 110 Hz carrier."
  },
  {
    name: "Sleep Stage Detection",
    status: "Live",
    desc: "Heuristic classifier using RMS amplitude, ZCR, and dominant frequency band."
  },
  {
    name: "Smart Wake Sequence",
    status: "Live",
    desc: "Automatic wake trigger when light-sleep stage detected within target window."
  },
  {
    name: "Soundscape Library",
    status: "Live",
    desc: "3–5 pre-seeded demo soundscapes (Deep Space, Rain, Lo-Fi) ship on launch."
  },
  {
    name: "Session Persistence",
    status: "Live",
    desc: "Sleep sessions stored on-chain via Internet Computer / Motoko backend."
  },
  {
    name: "Admin Panel",
    status: "Deferred",
    desc: "Firebase upload workflow for curated soundscapes. Planned for v1.1."
  }
];
const TECH_STACK = [
  {
    name: "Web Audio API",
    badge: "indigo",
    note: "Binaural beat synthesis via OscillatorNode"
  },
  {
    name: "getUserMedia",
    badge: "indigo",
    note: "On-device mic capture — no server transmission"
  },
  {
    name: "React + TypeScript",
    badge: "violet",
    note: "Component UI with full type safety"
  },
  {
    name: "Framer Motion",
    badge: "violet",
    note: "Cinematic entrance animations and transitions"
  },
  {
    name: "Zustand",
    badge: "violet",
    note: "Lightweight in-app state management"
  },
  {
    name: "Internet Computer",
    badge: "amber",
    note: "Motoko canister for session persistence"
  },
  {
    name: "Internet Identity",
    badge: "amber",
    note: "Privacy-preserving authentication"
  }
];
const BADGE_COLORS = {
  indigo: {
    background: "oklch(0.45 0.12 260 / 0.2)",
    color: "oklch(0.75 0.12 260)",
    border: "1px solid oklch(0.45 0.12 260 / 0.3)"
  },
  violet: {
    background: "oklch(0.38 0.18 280 / 0.2)",
    color: "oklch(0.80 0.15 280)",
    border: "1px solid oklch(0.38 0.18 280 / 0.3)"
  },
  amber: {
    background: "oklch(0.72 0.18 70 / 0.15)",
    color: "oklch(0.85 0.14 70)",
    border: "1px solid oklch(0.72 0.18 70 / 0.3)"
  }
};
function WaveCanvas() {
  const canvasRef = React.useRef(null);
  const rafRef = React.useRef(0);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let t = 0;
    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    }
    resize();
    window.addEventListener("resize", resize);
    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const waves = [
        {
          amp: h * 0.08,
          freq: 0.012,
          speed: 0.018,
          y: h * 0.5,
          alpha: 0.18,
          hue: 260
        },
        {
          amp: h * 0.05,
          freq: 0.018,
          speed: 0.024,
          y: h * 0.6,
          alpha: 0.12,
          hue: 280
        },
        {
          amp: h * 0.06,
          freq: 9e-3,
          speed: 0.012,
          y: h * 0.4,
          alpha: 0.1,
          hue: 250
        }
      ];
      for (const wave of waves) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const y = wave.y + Math.sin(x * wave.freq + t * wave.speed) * wave.amp + Math.sin(x * wave.freq * 0.5 + t * wave.speed * 0.7) * wave.amp * 0.4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `oklch(0.55 0.15 ${wave.hue} / ${wave.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      t++;
      rafRef.current = requestAnimationFrame(draw);
    }
    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "canvas",
    {
      ref: canvasRef,
      tabIndex: -1,
      className: "absolute inset-0 w-full h-full pointer-events-none focus:outline-none",
      style: { outline: "none" }
    }
  );
}
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { stage: "awake", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-6 max-w-2xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "relative rounded-2xl overflow-hidden text-center py-10 px-6",
        style: {
          background: "oklch(0.14 0.08 265 / 0.55)",
          border: "1px solid oklch(0.35 0.12 265 / 0.25)",
          backdropFilter: "blur(20px)"
        },
        "data-ocid": "about.hero",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(WaveCanvas, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-[0.25em] text-primary/70 mb-3", children: "neuro-acoustic platform" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-bold gradient-text leading-tight mb-3", children: "About KAIROS" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base leading-relaxed max-w-sm mx-auto", children: "A neuro-acoustic sleep sanctuary powered by edge AI." })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.05, "data-ocid": "about.overview-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeading,
        {
          icon: Zap,
          label: "Core Pillars",
          sub: "Three interlocking systems that make KAIROS unique"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
        {
          icon: Waves,
          title: "Frequency Engine",
          desc: "Delta (1.5 Hz) & Theta (6 Hz) binaural beats over a 110 Hz carrier wave.",
          color: "oklch(0.45 0.12 260)"
        },
        {
          icon: Brain,
          title: "Sleep Inference",
          desc: "Real-time mic analysis using FFT & heuristic classifiers to detect sleep stages.",
          color: "oklch(0.45 0.18 280)"
        },
        {
          icon: Sunrise,
          title: "Smart Wake",
          desc: "Automatic wake trigger fires when light-sleep is detected in your target window.",
          color: "oklch(0.72 0.18 70)"
        }
      ].map(({ icon: Icon, title, desc, color }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 + 0.1, duration: 0.5 },
          "data-ocid": `about.pillar.item.${i + 1}`,
          className: "rounded-xl p-4 flex flex-col gap-2",
          style: {
            background: "oklch(0.12 0.04 260 / 0.5)",
            border: `1px solid ${color}30`
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-8 h-8 rounded-lg flex items-center justify-center",
                style: { background: `${color}20` },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17, style: { color }, strokeWidth: 1.8 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed", children: desc })
          ]
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.08, "data-ocid": "about.prd-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeading,
        {
          icon: Activity,
          label: "Product Roadmap",
          sub: "Feature hierarchy and release status"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Accordion, { type: "multiple", defaultValue: ["prd"], children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionItem, { value: "prd", className: "border-border/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AccordionTrigger,
          {
            "data-ocid": "about.prd.accordion-trigger",
            className: "text-sm font-display font-medium text-foreground/80 hover:text-foreground hover:no-underline py-3",
            children: "View Feature Hierarchy Table"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b",
              style: { borderColor: "oklch(0.30 0.06 260 / 0.3)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 pr-4 text-muted-foreground font-mono font-medium uppercase tracking-wider", children: "Feature" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 pr-4 text-muted-foreground font-mono font-medium uppercase tracking-wider", children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 text-muted-foreground font-mono font-medium uppercase tracking-wider", children: "Description" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: PRD_FEATURES.map(({ name, status, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `about.prd.item.${i + 1}`,
              className: "border-b last:border-0",
              style: {
                borderColor: "oklch(0.20 0.04 260 / 0.2)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 pr-4 font-display font-medium text-foreground/90 whitespace-nowrap", children: name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 pr-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider",
                    style: status === "Live" ? {
                      background: "oklch(0.50 0.15 170 / 0.2)",
                      color: "oklch(0.75 0.15 170)",
                      border: "1px solid oklch(0.50 0.15 170 / 0.3)"
                    } : {
                      background: "oklch(0.50 0.10 70 / 0.15)",
                      color: "oklch(0.72 0.18 70)",
                      border: "1px solid oklch(0.72 0.18 70 / 0.25)"
                    },
                    children: status
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-muted-foreground leading-relaxed", children: desc })
              ]
            },
            name
          )) })
        ] }) }) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.1, "data-ocid": "about.schema-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeading,
        {
          icon: Database,
          label: "Data Architecture",
          sub: "Key data types powering the KAIROS backend"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CodeBlock, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "type" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "SleepSession" }),
        " = ",
        "{",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "id" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "string" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "userId" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "string" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "startedAt" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "bigint" }),
        ";",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// nanoseconds (ICP time)" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "endedAt" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "bigint" }),
        " | ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "null" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "stages" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "StageEvent" }),
        "[];",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "soundscapeId" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "string" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "wakeConfig" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "WakeConfig" }),
        ";",
        "\n",
        "};",
        "\n\n",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "type" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "Soundscape" }),
        " = ",
        "{",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "id" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "string" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "name" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "string" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "tag" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"Healing"' }),
        " | ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"Focus"' }),
        " | ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"Deep"' }),
        ";\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "binauralTarget" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"delta"' }),
        " | ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"theta"' }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "audioUrl" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "string" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "durationMs" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "number" }),
        ";",
        "\n",
        "};",
        "\n\n",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "type" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "WakeConfig" }),
        " = ",
        "{",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "targetWakeAt" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "bigint" }),
        "; ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// epoch ns" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "windowMinutes" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "number" }),
        "; ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// e.g. 30" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "autoTrigger" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "boolean" }),
        ";",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// always true in v1" }),
        "\n",
        "};",
        "\n\n",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "type" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "UserPreferences" }),
        " = ",
        "{",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "defaultSoundscapeId" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "string" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "binauralVolume" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "number" }),
        "; ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// 0–1" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "soundscapeVolume" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "number" }),
        "; ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// 0–1" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "reducedMotion" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "boolean" }),
        ";",
        "\n",
        "};",
        "\n\n",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "type" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "StageEvent" }),
        " = ",
        "{",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "stage" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"light"' }),
        " | ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"deep"' }),
        " | ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"rem"' }),
        " |",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"awake"' }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "detectedAt" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "bigint" }),
        ";",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "confidence" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "number" }),
        "; ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// 0–1" }),
        "\n",
        "};",
        "\n"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.12, "data-ocid": "about.signal-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeading,
        {
          icon: Brain,
          label: "The Robotic Ear",
          sub: "How sleep stages are detected from acoustic signals"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PipelineStep,
          {
            num: 1,
            title: "Mic Capture — getUserMedia",
            detail: "Browser requests microphone access. Audio stream piped into AudioContext with zero cloud transmission."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PipelineStep,
          {
            num: 2,
            title: "FFT Analysis — AnalyserNode (2048 bins)",
            detail: "getByteFrequencyData() called every 200 ms. 2048-point FFT resolves sub-Hz resolution at 44.1 kHz sample rate."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PipelineStep,
          {
            num: 3,
            title: "Feature Extraction — RMS · ZCR · Dominant Band",
            detail: "Three scalar features per frame: Root Mean Square amplitude, Zero-Crossing Rate, and the dominant frequency bin index."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PipelineStep,
          {
            num: 4,
            title: "Heuristic Classifier",
            detail: "Threshold logic maps (rms, zcr, dominantBin) triplet to Light / Deep / REM with configurable hysteresis."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PipelineStep,
          {
            num: 5,
            title: "Stage Output → UI + Audio Engine",
            detail: "Classified stage propagates to Zustand store, triggering binaural frequency swap and circadian UI shift.",
            last: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3", children: "useSleepInference.ts — heuristic classifier" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CodeBlock, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "function" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(P, { children: "classifyStage" }),
        "(",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "rms" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "number" }),
        ",",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "zcr" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "number" }),
        ", ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "dominantBin" }),
        ": ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "number" }),
        "):",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(T, { children: "SleepStage" }),
        " ",
        "{",
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// Low amplitude + low ZCR → deep, slow oscillations" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "if" }),
        " (",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "rms" }),
        " ",
        "<",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: "0.015" }),
        " && ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "zcr" }),
        " ",
        "<",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: "0.08" }),
        ") ",
        "{",
        "\n",
        "    ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "return" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"deep"' }),
        ";",
        "\n",
        "  ",
        "}",
        "\n\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// High ZCR + mid frequency → REM eye-movement noise" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "if" }),
        " (",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "zcr" }),
        " ",
        ">",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: "0.25" }),
        " && ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "dominantBin" }),
        " ",
        ">",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: "30" }),
        " && ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "dominantBin" }),
        " ",
        "<",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: "80" }),
        ") ",
        "{",
        "\n",
        "    ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "return" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"rem"' }),
        ";",
        "\n",
        "  ",
        "}",
        "\n\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// Moderate amplitude, low ZCR → light sleep" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "if" }),
        " (",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "rms" }),
        " ",
        "<",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: "0.035" }),
        " && ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(N, { children: "zcr" }),
        " ",
        "<",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: "0.18" }),
        ") ",
        "{",
        "\n",
        "    ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "return" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"light"' }),
        ";",
        "\n",
        "  ",
        "}",
        "\n\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(C, { children: "// Fallback: ambient noise or movement → awake" }),
        "\n",
        "  ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(K, { children: "return" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(S, { children: '"awake"' }),
        ";",
        "\n",
        "}"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.14, "data-ocid": "about.stack-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeading,
        {
          icon: Zap,
          label: "Technology Stack",
          sub: "Every layer powering the KAIROS platform"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: TECH_STACK.map(({ name, badge, note }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -8 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.06, duration: 0.4 },
          "data-ocid": `about.stack.item.${i + 1}`,
          className: "flex items-start gap-3 rounded-xl p-3",
          style: {
            background: "oklch(0.12 0.04 260 / 0.4)",
            border: "1px solid oklch(0.25 0.06 260 / 0.2)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold whitespace-nowrap mt-0.5",
                style: BADGE_COLORS[badge],
                children: name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed", children: note })
          ]
        },
        name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.16, "data-ocid": "about.privacy-section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { amber: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          animate: { scale: [1, 1.05, 1] },
          transition: {
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut"
          },
          className: "flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center",
          style: {
            background: "oklch(0.72 0.18 70 / 0.15)",
            border: "1px solid oklch(0.72 0.18 70 / 0.35)",
            boxShadow: "0 0 24px oklch(0.72 0.18 70 / 0.25)"
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Shield,
            {
              size: 22,
              style: { color: "oklch(0.85 0.14 70)" },
              strokeWidth: 1.8
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "font-display font-semibold text-lg mb-2",
            style: { color: "oklch(0.90 0.12 70)" },
            children: "Privacy Commitment"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-base leading-relaxed",
            style: { color: "oklch(0.80 0.08 70)" },
            children: [
              "Zero audio leaves your device.",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "font-medium",
                  style: { color: "oklch(0.88 0.14 70)" },
                  children: "All analysis runs in-memory in your browser."
                }
              ),
              " ",
              "No recordings, no cloud transmission, no profiling — ever."
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mt-4", children: [
          "On-device FFT",
          "No server upload",
          "In-memory only",
          "GDPR compliant"
        ].map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider",
            style: {
              background: "oklch(0.72 0.18 70 / 0.12)",
              color: "oklch(0.82 0.14 70)",
              border: "1px solid oklch(0.72 0.18 70 / 0.25)"
            },
            children: tag
          },
          tag
        )) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4" })
  ] }) });
}
export {
  AboutPage as default
};
