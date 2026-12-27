import type { Issue } from "../caretaker/triage";
import type { Board } from "../runs/publish";

export interface Proposal {
  /** The branch with the change, already published */
  branch: string;
  title: string;
  body: string;
}

export interface Forge extends Board {
  issue(number: number): Promise<Issue>;
  /** Can be repeated: one branch has only one proposal */
  propose(proposal: Proposal): Promise<{ url: string }>;
}
