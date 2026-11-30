"use client";

import { useEffect, useRef } from "react";

export function Form123({ formId }: { formId: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node || !formId) return;

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.defer = true;
    script.src = `https://form.123formbuilder.com/embed/${formId}.js`;
    script.dataset.role = "form";
    script.dataset.defaultWidth = "100%";
    node.appendChild(script);

    return () => {
      node.replaceChildren();
    };
  }, [formId]);

  if (!formId) return null;

  return <div ref={host} className="min-h-[240px] w-full" />;
}

export function FormSlot({
  formId,
  children,
}: {
  formId: string;
  children: React.ReactNode;
}) {
  if (formId) return <Form123 formId={formId} />;
  return children;
}
