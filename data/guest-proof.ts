// Publish only verified paid groups and verbatim comments approved for this use.
// Empty data deliberately produces no headings, quotes, counts or avatars.
export type GuestProof = {
  paidGroups?: { count: number; asOf: string };
  quotes: {
    firstName: string;
    shipOrSailing: string;
    outcome: string;
    approvedForWebsite: boolean;
    photo?: { src: string; approvedForWebsite: boolean };
  }[];
};

export const guestProof: GuestProof = { quotes: [] };
