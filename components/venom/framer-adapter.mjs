// Framer editor metadata does not affect the original renderer.
export const addPropertyControls = () => {};
export const ControlType = new Proxy({}, { get: (_, key) => String(key) });
export const useIsStaticRenderer = () => false;
