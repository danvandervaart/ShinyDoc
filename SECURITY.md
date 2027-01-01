# Security policy

## Reporting a vulnerability

Please **don't** report security problems in a public issue.

Use GitHub's private reporting instead: go to the [Security tab](../../security/advisories/new) and choose **Report a
vulnerability**. Only the maintainer can see the report.

Please include:

- the ShinyDoc version (**Settings ▸ About**), and your editor and its version,
- what an attacker could do, and what they'd need first,
- the steps to reproduce it.

You'll get an acknowledgement within a few days. Once a fix ships, the advisory is published with credit to you, unless you'd rather
stay anonymous.

## Supported versions

Only the latest release gets security fixes. If you installed a VSIX from this repository, download the
[latest release](../../releases/latest) before reporting.

## Scope

- **In scope:** both extensions, the command line, and the help sites ShinyDoc's own builder makes.
- **Claude Code and GitHub Copilot** run as programs of their own. Problems in them belong with
  [Anthropic](https://github.com/anthropics/claude-code/security) and [GitHub](https://github.com/github/copilot-cli/security).
- **Sandcastle and DocFX** are programs of others too. A problem in the way ShinyDoc starts them belongs here.
