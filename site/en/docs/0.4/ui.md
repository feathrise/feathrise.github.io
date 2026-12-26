# Design UI Layouts

In **Files**, browse to the project's assets, right-click the target folder, and choose **New → UI Layout (.rs)**. Enter a filename and confirm. A blank canvas opens in the center. The generated Rust module uses Bevy's native `bsn!` macro and depends only on Bevy. Import the module in your project and call `ui_scene` to create the UI. Double-click an existing UI `.rs` file to resume editing. You can also open and save legacy `.bsn` files.

Add containers, text, images, buttons, or data bindings from the palette on the left. Select a widget in the hierarchy or on the canvas. Drag to reposition it, or edit the fields on the right and click **Apply Properties**. Use the top bar to save, undo, and redo. The canvas and **Source** view share the same draft and history.

Switch between **Edit** and **Interaction Preview** next to the size and narrow-screen controls. Switching modes leaves the file unchanged. In **Interaction Preview**, click a button to see its action ID. The canvas displays binding IDs. The running project supplies the values.

Keep `// feathrise-ui: editable` on the first line of each editable UI `.rs` file so the editor opens the canvas. Ordinary Rust files open in the text editor. You can edit supported `bsn!` layouts in **Source** and return to preview to reload the layout. Canvas edits replace only the macro body, preserving imports, functions, and handwritten logic outside it. If a component or expression inside the macro is unsupported, follow the diagnostic and edit the source. Use one `bsn!` scene per editable module.

## Design a Button Bar for Narrow Screens

1. Add a container. Set a horizontal or vertical layout, width `100%`, and height `auto`. Adjust spacing and padding. Select the container before adding a button to place it inside. Selecting an existing button first adds a sibling instead.
2. Set text, font size, background color, and action ID, then click **Apply Properties**. Leave X and Y empty for automatic layout. To regroup an item, enter a target parent container ID on the right and adjust its order.
3. Change the canvas size and try **Narrow**. Check wrapping and margins. Click the button in **Interaction Preview** to verify its action ID. The project must handle that ID to open an inventory or pause the game.

[↑ Contents](./index.md#feathrise-editor-user-guide)
