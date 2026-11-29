import { confirm } from "react-confirm-alert";

const open = (tone) => {
  return async (title, message, onAccept) => {
    const ok = await confirm({ title, message, tone });

    if (ok) {
      await onAccept();
    }

    return ok;
  };
};

export const modal = {
  positive: open(undefined),
  negative: open("danger"),
};
