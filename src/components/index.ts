// Registry of reusable scene components, looked up by name from episode.json.
// Add a component here once; reuse it across episodes.
import type React from "react";

export const components: Record<string, React.FC<Record<string, unknown>>> = {};
