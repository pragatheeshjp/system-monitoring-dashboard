// Claude Code PreToolUse hook for Bash.
// Blocks a small set of high-risk commands. It is a safety net, not a security boundary.
const fs = require("node:fs");

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk => input += chunk);
process.stdin.on("end", () => {
  try {
    const event = JSON.parse(input);
    const command = String(event?.tool_input?.command ?? "");

    const blocked = [
      /\bgit\s+push\b.*(--force|-f)(\s|$)/i,
      /\bgit\s+reset\s+--hard\b/i,
      /\bgit\s+clean\s+-[^\n]*f/i,
      /\brm\s+-rf\s+\/(?:\s|$)/i,
      /\bdocker\s+system\s+prune\b/i,
      /\bdocker\s+volume\s+prune\b/i,
      /\bsupabase\s+db\s+reset\b/i
    ];

    const match = blocked.find(pattern => pattern.test(command));
    if (match) {
      process.stderr.write(
        "Blocked by project safety hook: this command can destroy data or rewrite shared history. " +
        "Ask the user for explicit approval and explain the impact before proceeding.\n"
      );
      process.exit(2);
    }

    process.exit(0);
  } catch (error) {
    // Fail closed if the hook cannot parse its input.
    process.stderr.write("Safety hook could not validate the command; blocked for safety.\n");
    process.exit(2);
  }
});
