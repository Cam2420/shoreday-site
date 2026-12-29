import Image from "next/image";
import { guestProof } from "@/data/guest-proof";

export default function GuestProof() {
  const { paidGroups, quotes } = guestProof;
  const count = paidGroups && Number.isSafeInteger(paidGroups.count) &&
    paidGroups.count > 0 && paidGroups.asOf.trim() ? paidGroups : null;
  const stories = quotes.filter(q => q.approvedForWebsite && q.firstName.trim() &&
    q.shipOrSailing.trim() && q.outcome.trim()).slice(0, 5);
  if (stories.length < 3) stories.length = 0;
  if (!count && !stories.length) return null;

  return (
    <section className="section-wrap" aria-labelledby="guest-title">
      <h2 id="guest-title">Nassau with ShoreDay</h2>
      {count && <p>{count.count} {count.count === 1 ? "group" : "groups"} paid for a Nassau plan as of {count.asOf}.</p>}
      {!!stories.length && (
        <div className="guest-stories">
          {stories.map(({ firstName, shipOrSailing, outcome, photo }) => (
            <figure key={outcome}>
              <blockquote>“{outcome}”</blockquote>
              <figcaption>
                {photo?.approvedForWebsite && photo.src.trim() ? (
                  <Image src={photo.src} alt="" width={40} height={40} />
                ) : (
                  <span aria-hidden="true">{firstName[0]}</span>
                )}
                {firstName} · {shipOrSailing}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
