# Direct a cinematic

Turn [the lift](./index.md) into a four-second shot sequence. Establish the scene with a wide view, then move closer as the platform rises.

## Create the cinematic

Save the scene. Right-click its root in the scene tree and choose **New → Cinematic**. Open **Cinematic Settings**, name the cinematic, set a duration of 4 seconds, enable camera control and click **Apply Settings**.

## Block out the shots

| Time | Track | Action |
| --- | --- | --- |
| 0 s | Camera | Use a perspective view. Right-drag and scroll to fit both lift positions in the frame. Click **Record Viewport Camera**. |
| 1 s | Scene Animation | Click **Select Scene Animation…**. Pick the saved lift clip, choose play and click **Add**. |
| 2 s | Camera | Move closer to the raised platform and record a second shot. Enable **Smooth** and update the selection to ease into this shot. |

Save from the top bar. Check for two camera thumbnails. Preview from the beginning and watch the platform stay inside the frame.

::: tip Adjust a shot
Exit preview before reframing. Recording at the same time replaces the existing shot. Change the lift height on its [scene animation track](/en/docs/0.4/timeline.md).
:::

## Export and review

Save both files and choose **Export Video…** at the bottom of the cinematic timeline. Pick a new filename and confirm the scene ID. Keep the defaults of `1920 × 1080` at 30 fps and click **Export MP4**. Open the finished file and check the opening shot, camera move and end frame.

If encoding fails, check that FFmpeg includes `libx264`. See [export troubleshooting](/en/docs/0.4/export.md). You can also [bind a trigger rule](/en/docs/0.4/cinematics.md) to play this sequence when a player enters a location.
