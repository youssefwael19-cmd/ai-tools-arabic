import { topAdCode, middleAdCode } from "./ad-code";

type Props = {
  variant: "top" | "middle";
};

export default function AdSlot({ variant }: Props) {
  const code = variant === "top" ? topAdCode : middleAdCode;

  return (
    <aside
      className={`ad-slot ad-slot--${variant}`}
      aria-label="مساحة إعلانية"
      data-ad-slot={variant}
    >
      {code ? (
        code
      ) : (
        <div className="ad-slot__empty">
          <span className="ad-slot__tag">مساحة إعلانية</span>
          <span className="ad-slot__hint">AD SPACE</span>
        </div>
      )}
    </aside>
  );
}
