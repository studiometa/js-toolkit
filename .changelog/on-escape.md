### Added

- Add `onEscape()` to the utils: open surfaces share one order, across copies of the package, so `Escape` closes only the last opened one, and neither the surfaces behind it nor a native modal `<dialog>` or `popover="auto"` close on the same press
