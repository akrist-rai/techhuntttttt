import { exec } from "node:child_process";
import { promisify } from "node:util";

const execAsync = promisify(exec);

// The bug: `name` is interpolated directly into a shell command. Whatever
// got past /upload above (which happily accepts any string, including
// one with shell metacharacters, since Node's fs calls aren't
// shell-interpreted) reaches here completely unsanitized. You don't even
// need a prior matching upload — this never checks the file exists
// before running the command.
export async function GET({ url }) {
  const name = url.searchParams.get("name") ?? "";
  try {
    const { stdout, stderr } = await execAsync(
      `file uploads/${name} 2>&1 || true`,
      { cwd: process.cwd(), timeout: 5000 },
    );
    return new Response(stdout + stderr || "(no output)");
  } catch (e) {
    return new Response(`ERROR: ${e.message}`, { status: 500 });
  }
}
