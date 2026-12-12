"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const PIN_LENGTH = 4;
const PIN_NUMBER = "1111";
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "Clear", "0", "Del"];

export default function KeypadPage() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [hasError, setHasError] = useState(false);

  function pressKey(key: string) {
    setHasError(false);
    if (key === "Clear") {
      setPin("");
    } else if (key === "Del") {
      setPin(pin.slice(0, -1));
    } else if (pin.length < PIN_LENGTH) {
      setPin(pin + key);
    }
  }
}
