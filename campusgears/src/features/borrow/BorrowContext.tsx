import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type {
  BorrowItem,
  BorrowSlip,
  Purpose,
} from "@/types/borrow";

import type { Equipment } from "@/types/equipment";
import * as borrow from "./utils/borrow";

type BorrowContextValue = {
  items: BorrowItem[];
  purpose: Purpose;
  days: number;

  totalQuantity: number;
  depositPrice: number;
  serviceFee: number;
  totalPrice: number;

  submittedSlip: BorrowSlip | null;

  setPurpose: (purpose: Purpose) => void;
  setDays: (days: number) => void;

  add: (equipment: Equipment, quantity?: number) => void;
  change: (key: string, delta: number) => void;
  remove: (key: string) => void;
  clear: () => void;

  completeSubmission: (slip: BorrowSlip) => void;
  clearSubmittedSlip: () => void;
};

const BorrowContext = createContext<BorrowContextValue | null>(null);

export function BorrowProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<BorrowItem[]>([]);
  const [purpose, setPurpose] = useState<Purpose>("course");
  const [days, setDaysState] = useState(1);

  const [submittedSlip, setSubmittedSlip] =
    useState<BorrowSlip | null>(null);

  const add = useCallback(
    (equipment: Equipment, quantity = 1) => {
      setItems((current) =>
        borrow.addToBorrowSlip(current, equipment, quantity)
      );
    },
    []
  );

  const change = useCallback((key: string, delta: number) => {
    setItems((current) =>
      borrow.changeQuantity(current, key, delta)
    );
  }, []);

  const remove = useCallback((key: string) => {
    setItems((current) =>
      borrow.removeFromBorrowSlip(current, key)
    );
  }, []);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  const updateDays = useCallback((value: number) => {
    setDaysState(Math.max(1, Math.floor(value)));
  }, []);

  // Lưu phiếu thành công và làm mới phiếu hiện tại
  const completeSubmission = useCallback((slip: BorrowSlip) => {
    setSubmittedSlip(slip);
    setItems([]);
    setPurpose("course");
    setDaysState(1);
  }, []);

  const clearSubmittedSlip = useCallback(() => {
    setSubmittedSlip(null);
  }, []);

  const totalQuantity = borrow.getTotalQuantity(items);
  const depositPrice = borrow.getDepositPrice(items);

  const serviceFee = borrow.getServiceFee(
    purpose,
    totalQuantity,
    days
  );

  const totalPrice = borrow.getTotalPrice(
    items,
    purpose,
    days
  );

  const value = useMemo<BorrowContextValue>(
    () => ({
      items,
      purpose,
      days,

      totalQuantity,
      depositPrice,
      serviceFee,
      totalPrice,

      submittedSlip,

      setPurpose,
      setDays: updateDays,

      add,
      change,
      remove,
      clear,

      completeSubmission,
      clearSubmittedSlip,
    }),
    [
      items,
      purpose,
      days,
      totalQuantity,
      depositPrice,
      serviceFee,
      totalPrice,
      submittedSlip,
      updateDays,
      add,
      change,
      remove,
      clear,
      completeSubmission,
      clearSubmittedSlip,
    ]
  );

  return (
    <BorrowContext.Provider value={value}>
      {children}
    </BorrowContext.Provider>
  );
}

export function useBorrow(): BorrowContextValue {
  const context = useContext(BorrowContext);

  if (context === null) {
    throw new Error("useBorrow phải nằm trong BorrowProvider");
  }

  return context;
}
