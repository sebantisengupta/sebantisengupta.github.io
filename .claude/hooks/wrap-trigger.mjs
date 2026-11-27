// UserPromptSubmit: notice when the user's message asks to wrap up, and point Claude at the skill.
const input = JSON.parse((await new Response(process.stdin).text()) || "{}");
const prompt = String(input.prompt ?? "");

const TRIGGER =
  /\b(wrap(ping)?[\s-]?(it\s+)?up|let'?s\s+wrap|end\s+(the\s+|this\s+)?(session|thread|day)|done\s+for\s+(today|now|the\s+day|tonight)|call\s+it\s+a\s+(day|night)|signing\s+off|that'?s\s+(all|it)\s+for\s+(today|now)|hand\s?over|new\s+thread)\b/i;

if (!prompt.startsWith("/") && TRIGGER.test(prompt)) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "UserPromptSubmit",
        additionalContext:
          "The user's message may be asking to wrap up. If they are asking to end or hand over this " +
          "thread (not just discussing or editing the wrap-up procedure itself), run the wrap-up skill " +
          "after you finish anything else they asked for in this message.",
      },
    }),
  );
}
