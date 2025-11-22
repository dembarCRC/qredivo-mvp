'use client';

import { QRCodeCanvas } from 'qrcode.react';

export default function QrCode({ value }: { value: string }) {
  return <QRCodeCanvas value={value} size={180} />;
}