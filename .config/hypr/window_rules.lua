hl.window_rule({
	name = "suppress-maximize-events",
	match = { class = ".*" },
	suppress_event = "maximize",
})

hl.window_rule({
	name = "fix-xwayland-drags",
	match = {
		class = "^$",
		title = "^$",
		xwayland = true,
		float = true,
		fullscreen = false,
		pin = false,
	},

	no_focus = true,
})

hl.window_rule({
	name = "xwayland-video-bridge-fixes",
	match = {
		class = "xwaylandvideobridge",
	},

	no_initial_focus = true,
	no_focus = true,
	no_anim = true,
	no_blur = true,
	max_size = { 1, 1 },
	opacity = 0.0,
})

hl.window_rule({
	name = "mpv-gui",
	match = {
		class = "mpv",
	},
	float = true,
	size = { "monitor_w * 0.4", "monitor_h * 0.5" },
})

hl.window_rule({
	match = {
		float = true,
	},
	pin = true,
	float = true,
})
