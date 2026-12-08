import type {
  BorrowItem,
  BorrowSlip,
  Purpose,
} from "@/types/borrow";

import {
  MAX_PER_ITEM,
  MAX_PER_SLIP,
} from "../utils/borrow";

type SubmitBorrowSlipInput = {
  items: BorrowItem[];
  days: number;
  purpose: Purpose;
  detail?: string;
  summary: string;
};

export async function submitBorrowSlip(
  input: SubmitBorrowSlipInput
): Promise<BorrowSlip> {

  if (input.items.length === 0) {
    throw new Error("Phiếu mượn chưa có thiết bị.");
  }

  if (!Number.isInteger(input.days) || input.days < 1) {
    throw new Error("Số ngày mượn không hợp lệ.");
  }

  if (
    input.purpose === "event" &&
    (!input.detail || input.detail.trim().length < 10)
  ) {
    throw new Error("Vui lòng nhập mô tả sự kiện ít nhất 10 ký tự.");
  }

  for (const item of input.items) {
    if (
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > MAX_PER_ITEM
    ) {
      throw new Error(
        `Số lượng ${item.equipment.name} không hợp lệ.`
      );
    }

    if (item.quantity > item.equipment.stock) {
      throw new Error(
        `${item.equipment.name} không đủ số lượng trong kho.`
      );
    }
  }

  const totalQuantity = input.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (totalQuantity > MAX_PER_SLIP) {
    throw new Error("Phiếu mượn vượt quá giới hạn thiết bị.");
  }

  await new Promise<void>((resolve) => {
    setTimeout(resolve, 800);
  });

  const code =
    `CG${Date.now().toString().slice(-8)}`;

  return {
    code,
    items: input.items.map((item) => ({ ...item })),
    days: input.days,
    purpose: input.purpose,
    detail: input.detail?.trim(),
    summary: input.summary,
  };
}
