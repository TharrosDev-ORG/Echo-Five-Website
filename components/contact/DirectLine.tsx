import { contact } from "@/lib/content/contact";
import { principal } from "@/lib/content/shared";

/** Beside the contact hero: the promise that a person reads the note, and who that is. */
export default function DirectLine() {
  return (
    <div className="border-t border-rule-strong pt-6">
      <p className="label text-fg-3">{contact.directLineLabel}</p>
      <p className="serif mt-5 text-h3 text-fg">{contact.directLine}</p>
      <p className="mt-8 border-l border-accent pl-4 leading-snug">
        <span className="block font-medium text-fg">{principal.name}</span>
        <span className="block text-small text-fg-3">{principal.role}</span>
      </p>
    </div>
  );
}
