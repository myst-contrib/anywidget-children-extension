# Anywidget Theme Extension

This repo contains a demo MyST Theme extension that adds a `myst:children` trait to Anywidget models. Models that define this trait may communicate with the MyST AST Renderer to update the AST that is rendered.

> [!Caution]
> Right now, this won't build as the @myst-theme/federation package is not published.

There is also an anywidget that uses this protocol to render a filterable table. This is facilitated by a plugin.
