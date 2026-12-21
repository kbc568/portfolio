"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const ContactModal = dynamic(() => import("./ContactModal"), {
  loading: () => <p>여는 중...</p>,
});

export function ContactButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} style={{}}>
        연락하기
      </button>
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </>
  );
}
