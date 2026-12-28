// Fallback light dismiss untuk browser tanpa atribut closedby (Safari).
export function lightDismiss(dialog: HTMLDialogElement) {
  if ("closedBy" in HTMLDialogElement.prototype) return;
  const outside = (e: PointerEvent) => {
    const target = e.target as Node;
    if (target !== dialog && dialog.contains(target)) return false;
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressed = false;
  const down = (e: PointerEvent) => { pressed = outside(e); };
  const up = (e: PointerEvent) => { if (pressed && outside(e)) dialog.close(); };
  dialog.addEventListener("pointerdown", down);
  dialog.addEventListener("pointerup", up);
  return () => {
    dialog.removeEventListener("pointerdown", down);
    dialog.removeEventListener("pointerup", up);
  };
}
