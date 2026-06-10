import { useState } from "react";
import { motion } from "framer-motion";
import { Delete } from "lucide-react";
import { BambooLogo } from "./BambooLogo";

export function PinEntry({
  correctPin,
  title,
  onSuccess,
}: {
  correctPin: string;
  title: string;
  onSuccess: () => void;
}) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const press = (d: string) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    if (next.length === 4) {
      if (next === correctPin) {
        onSuccess();
      } else {
        setError(true);
        setTimeout(() => {
          setPin("");
          setError(false);
        }, 600);
      }
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-charcoal px-6">
      <BambooLogo size={64} />
      <h1 className="mt-6 font-serif text-3xl text-ivory">{title}</h1>
      <motion.div
        animate={error ? { x: [0, -10, 10, -8, 8, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="mt-8 flex gap-3"
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`h-4 w-4 rounded-full border ${pin.length > i ? "bg-gold border-gold" : "border-ivory/40"}`}
          />
        ))}
      </motion.div>
      <div className="mt-10 grid grid-cols-3 gap-4">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
          <button
            key={d}
            onClick={() => press(d)}
            className="h-16 w-16 rounded-full border border-ivory/20 font-serif text-2xl text-ivory transition-colors hover:bg-primary"
          >
            {d}
          </button>
        ))}
        <span />
        <button
          onClick={() => press("0")}
          className="h-16 w-16 rounded-full border border-ivory/20 font-serif text-2xl text-ivory transition-colors hover:bg-primary"
        >
          0
        </button>
        <button
          onClick={() => setPin((p) => p.slice(0, -1))}
          className="flex h-16 w-16 items-center justify-center rounded-full text-ivory/70 hover:text-ivory"
          aria-label="Effacer"
        >
          <Delete size={24} />
        </button>
      </div>
    </div>
  );
}