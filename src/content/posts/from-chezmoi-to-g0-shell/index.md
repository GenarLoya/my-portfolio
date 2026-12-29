---
title: From chezmoi to g0-shell — How My Dotfiles Evolved
description: How I went from chezmoi to a bare git repo, and then replaced most of my desktop's separate tools with one Rust shell.
date: 2026-12-29
---

In June I wrote about [managing my dotfiles with chezmoi](/posts/g0dots-chezmoi/).
Six months later I use neither chezmoi nor most of the programs in that
post. Two repos took their place:

- [g0-dotfiles](https://github.com/GenarLoya/g0-dotfiles) holds the
  configuration, in a bare git repo.
- [g0-shell](https://github.com/GenarLoya/g0-shell) is the desktop itself: a
  shell for Hyprland, written in Rust with GPUI.

## Where I started

The chezmoi repo configured a desktop made of separate programs: niri,
waybar, rofi, mako, hyprlock, hypridle and a wallpaper daemon. Each had its
own config format and its own theme files.

One of my reasons for picking chezmoi was templating, so that one repo could
target different machines. Looking back at that repo, it has exactly one
template, `.chezmoi.toml.tmpl`, and **it is empty**. I was paying for a layer
I never used:

- Files had encoded names, like `private_dot_config/` or
  `executable_rofi-launcher`.
- There were two copies of everything, the source and the applied one, and I
  had to keep them in step.

## Step 1: a bare git repo

In August I started over with plain git. The repo is bare, and its work tree
is my home folder:

```bash
git --git-dir="$HOME/.g0-dotfiles" --work-tree="$HOME" "$@"
```

That line is the whole tool. Saved as a script called `dot`, it gives me
`dot status`, `dot add` and `dot push`. The file I edit is the file git
tracks, with its real name, in its real place.

| Task                    | chezmoi                        | Bare repo                      |
| ----------------------- | ------------------------------ | ------------------------------ |
| Edit a file             | Edit the source, then apply    | Edit the file                  |
| File names              | `dot_`, `private_`, `executable_` | The real ones               |
| Per-machine differences | Templates                      | An ignored `machine.env`       |
| Extra tool to install   | chezmoi                        | None, just git                 |

`machine.env` covers what templates were meant to solve. It holds the few
values that change between computers, like the keyboard layout and the
terminal font size, and it never reaches the repo.

The bare repo has one sharp edge: to git, "untracked" means **my entire home
folder**. A careless `dot add -A` or `dot clean` could do real damage.

## Step 2: the config was not the problem

Moving to git simplified how I stored my files, but not what was in them. I
moved to Hyprland and kept swapping pieces: waybar, then ironbar; rofi, then
Walker. The scripts between them kept growing too. A Python script turned the
wallpaper into a palette, then wrote it out in a different format for each
program.

By then, much of the repo was glue. It existed to make separate programs look
and behave like one.

## Step 3: g0-shell

So I started writing that one program. The first commit of g0-shell is from
December 25, and it now has about 16,000 lines of Rust. It took over these
jobs:

| Before                         | Now, in g0-shell                     |
| ------------------------------ | ------------------------------------ |
| waybar, then ironbar           | The bar                              |
| rofi, then Walker              | The launcher, with Elephant behind it |
| mako                           | Notifications                        |
| Wi-Fi and Bluetooth scripts    | The control panel                    |
| hyprlock                       | The lock screen                      |
| The SDDM login theme           | A greeter for greetd                 |
| The wallpaper daemon           | The wallpaper and its picker         |
| A Python theme script          | `g0-shell theme`                     |

The launcher finds apps, does quick calculations and searches the web:

![g0-shell launcher listing apps over a dark blue wallpaper](./images/launcher.png)

The control panel gathers the network, sound, theme and system usage:

![Control panel with Wi-Fi, Bluetooth, theme and microphone buttons, a volume slider, and CPU and memory usage](./images/control-panel.png)

The colors follow the wallpaper. Picking a red one turns the whole shell red,
including the bar and the window borders:

![Wallpaper picker with a row of thumbnails and a preview of the palette taken from the selected wallpaper](./images/wallpaper-picker.png)

The screenshot editor, which took over from Satty, can draw on the selection
before copying it:

![Screenshot editor with a selected region, an arrow and an ellipse drawn on it, and a toolbar](./images/screenshot-editor.png)

And the lock screen shares the same look:

![Lock screen with the time, the user name and a password field over a blurred wallpaper](./images/lock-screen.png)

Hyprland's startup file used to launch the bar, the notification daemon, the
launcher and the wallpaper, some of them after a `sleep`. Now it launches one
thing:

```lua
hl.on("hyprland.start", function()
    hl.exec_cmd("~/.local/bin/g0-shell")
end)
```

That process starts the rest, watches it, and restarts whatever dies.

## The shell now manages the dotfiles

This is the part that closes the circle. The `dot` script became a command of
the shell, and it knows about the sharp edge:

- `g0-shell dot` passes everything to git, but **refuses** `clean`, and
  `add -A`, `add .` or `stash -u` when they would touch the whole home folder.
- `g0-shell dot sync` pulls and pushes. If the histories diverged, it stops
  and leaves the decision to me.
- `g0-shell install` prepares a new machine: packages, dotfiles, login screen
  and boot. It compares what is there with what is needed, shows only what is
  missing, and asks before each step.

My old `install.sh` ran everything from top to bottom. This one can run as
many times as I want, and `--dry-run` shows the changes without making them.

## What I gave up

- **chezmoi is ready to use, and this is not.** Every bug in my bar is now
  mine to fix.
- **It only fits my setup.** The installer expects Arch Linux, and the shell
  expects Hyprland.
- **I maintain a patch.** The lock screen needs a modified copy of GPUI's
  Linux backend, which lives inside the repo.
- **chezmoi does more.** If you need templates or integration with a password
  manager, a bare repo gives you neither.

## Would I recommend it?

The bare repo, yes, if your machines are similar and you already know git. It
takes a few minutes to set up, and there is little to learn.

Writing your own shell is another matter. It makes sense if you want to build
one, not if you just want tidy dotfiles. For me it was the natural next step:
first I managed the configuration of my desktop, and then I started writing
the desktop.
