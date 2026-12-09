import clsx from "clsx";

/**
 * Segnaposto ben visibile per un'informazione che manca e che deve
 * fornire Cosimo. Va tolto (o sostituito col testo vero) prima della
 * pubblicazione: cerca "<Todo" o "todo:" nel progetto per trovarli tutti.
 */
export function Todo({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  // Mai visibile sul sito pubblicato: solo in anteprima locale.
  if (process.env.NODE_ENV === "production") return null;
  return (
    <span
      role="note"
      className={clsx(
        "block border-2 border-dashed border-black bg-[#fff3a6] px-3 py-2 text-sm leading-snug font-medium text-black",
        className,
      )}
    >
      <strong className="mr-1 font-bold tracking-[0.08em]">TODO</strong>
      {children}
    </span>
  );
}
