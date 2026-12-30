// These three APIs are Framer editor metadata, not the animation renderer.
export const addPropertyControls = () => {};
export const ControlType = new Proxy({}, { get: (_, key) => String(key) });
export const useIsStaticRenderer = () => false;
