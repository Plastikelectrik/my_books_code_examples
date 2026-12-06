butler login
butler push release/LanternRun-1.2.0-windows.zip \
    lantern-pixel/lantern-run:windows --userversion 1.2.0
butler push web.zip lantern-pixel/lantern-run:html5 \
    --userversion 1.2.0
butler status lantern-pixel/lantern-run
