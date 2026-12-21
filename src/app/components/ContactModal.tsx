"use client";

type Props = {
  onClose: () => void;
};

export default function ContactModal({ onClose }: Props) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="연락처"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 12,
          minWidth: 280,
        }}
      >
        <h2>연락처</h2>
        <p>이메일: kbc068@naver.com</p>
        <button type="button" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}
