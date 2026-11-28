# Claude Code project configuration

This directory contains project-scoped Claude Code settings, hooks and skills.

## Contents
- `settings.json`: project permissions and the Bash safety hook.
- `hooks/guard-destructive-commands.js`: blocks selected high-risk commands.
- `skills/`: focused instructions that Claude can load when the task matches the skill description.

## Install
Copy the `.claude` directory to the root of your project. Keep `CLAUDE.md` at the repository root.

Open Claude Code from the project root so it can discover the project instructions and skills.

## Trust and settings
Claude Code may ask you to trust project settings/hooks. Review the files before accepting. The hook is a basic safety net, not a security boundary. It does not replace reviewing commands or using Git backups.

## Customization
After the repository is created, update the instructions to match actual package scripts, environment variable names, deployment providers and schema decisions. Do not add real secrets to these files.
